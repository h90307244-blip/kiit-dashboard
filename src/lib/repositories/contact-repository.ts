import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type {
  InquiryType as PrismaInquiryType,
  PrismaClient,
} from "@prisma/client";

import type { ContactRecord, InquiryType } from "@/lib/types";
import { getPrisma } from "@/lib/db/prisma";

export interface ContactRepository {
  create(record: ContactRecord): Promise<ContactRecord>;
}

const STORE_PATH =
  process.env.CONTACT_STORE_PATH ??
  path.join(process.cwd(), "data", "contact-submissions.json");

/**
 * Serialises read-modify-write cycles inside this process so two concurrent
 * submissions cannot overwrite each other's message.
 */
let writeChain: Promise<unknown> = Promise.resolve();

function withWriteLock<T>(task: () => Promise<T>): Promise<T> {
  const result = writeChain.then(task, task);
  writeChain = result.then(
    () => undefined,
    () => undefined,
  );
  return result;
}

async function readMessages(): Promise<ContactRecord[]> {
  try {
    const raw = await readFile(/* turbopackIgnore: true */ STORE_PATH, "utf8");
    const parsed: unknown = JSON.parse(raw);

    if (!Array.isArray(parsed)) {
      throw new Error("Contact store is not an array.");
    }

    return parsed as ContactRecord[];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

class JsonContactRepository implements ContactRepository {
  async create(record: ContactRecord): Promise<ContactRecord> {
    return withWriteLock(async () => {
      const messages = await readMessages();
      messages.push(record);

      await mkdir(/* turbopackIgnore: true */ path.dirname(STORE_PATH), { recursive: true });
      await writeFile(/* turbopackIgnore: true */ STORE_PATH, `${JSON.stringify(messages, null, 2)}\n`, "utf8");

      return record;
    });
  }
}

const inquiryTypeToPrisma: Record<InquiryType, PrismaInquiryType> = {
  internship: "INTERNSHIP",
  collaboration: "COLLABORATION",
  campus: "CAMPUS",
  general: "GENERAL",
};

class PrismaContactRepository implements ContactRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async create(record: ContactRecord): Promise<ContactRecord> {
    await this.prisma.contactMessage.create({
      data: {
        id: record.id,
        name: record.name,
        email: record.email,
        inquiryType: inquiryTypeToPrisma[record.inquiryType],
        message: record.message,
        ipHash: record.ipHash,
        userAgent: record.userAgent,
        createdAt: new Date(record.createdAt),
      },
    });

    return record;
  }
}

export async function getContactRepository(): Promise<ContactRepository> {
  const prisma = await getPrisma();
  return prisma ? new PrismaContactRepository(prisma) : new JsonContactRepository();
}

/** Exposed for diagnostics; useful when running the JSON fallback. */
export const contactStorePath = STORE_PATH;
