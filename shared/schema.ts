import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const gameSpins = pgTable("game_spins", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  totalAmount: integer("total_amount").notNull(),
  timestamp: timestamp("timestamp").notNull().defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertGameSpinSchema = createInsertSchema(gameSpins).pick({
  totalAmount: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type GameSpin = typeof gameSpins.$inferSelect;
export type InsertGameSpin = z.infer<typeof insertGameSpinSchema>;

// Claim item structure for the QCAT bankruptcy slot machine
export interface ClaimItem {
  id: number;
  name: string;
  amount: number;
  note: string;
}

// All 15 real claim items from the QCAT case
export const claimItems: ClaimItem[] = [
  {
    id: 1,
    name: "Stage-2 ECU tune",
    amount: 1200,
    note: "Invoice INV-0315; charged, never delivered"
  },
  {
    id: 2,
    name: "Stage-2 DSG tune",
    amount: 900,
    note: "Same invoice & email chain"
  },
  {
    id: 3,
    name: "Disposal of parts fee",
    amount: 80,
    note: "Line-item on INV-0321; not performed"
  },
  {
    id: 4,
    name: "Interior cleaning/repair",
    amount: 1000,
    note: "Soiled cabin during 8-day detention"
  },
  {
    id: 5,
    name: "Rental car – 18 days",
    amount: 2016,
    note: "Hire receipts; loss-of-use period"
  },
  {
    id: 6,
    name: "Tow-truck removal",
    amount: 160,
    note: "Clayton's Towing invoice 27 June"
  },
  {
    id: 7,
    name: "Roadworthy certificates × 2",
    amount: 240,
    note: "RWC #00123 (initial); #00148 (post-repair)"
  },
  {
    id: 8,
    name: "Independent inspection",
    amount: 150,
    note: "Torque-It-Up report 30 June"
  },
  {
    id: 9,
    name: "Missed appointments",
    amount: 210,
    note: "Calendar screenshots + NDIS support letters"
  },
  {
    id: 10,
    name: "Alternate transport",
    amount: 100,
    note: "Uber, bus passes"
  },
  {
    id: 11,
    name: "Propshaft replacement",
    amount: 3500,
    note: "Ben's '$3,500 retail' email"
  },
  {
    id: 12,
    name: "Labour to fit propshaft",
    amount: 300,
    note: "Torque-It-Up labour quote"
  },
  {
    id: 13,
    name: "QCAT filing fee",
    amount: 160,
    note: "Receipt CCMS-INV-61790"
  },
  {
    id: 14,
    name: "Printing, postage",
    amount: 60,
    note: "Australia Post & Officeworks receipts"
  },
  {
    id: 15,
    name: "Oil service bundle + Tuning Tool",
    amount: 1283.50,
    note: "Unauthorized work + locked Alientech device"
  }
];

export const BANKRUPTCY_THRESHOLD = 10000;
export const TOTAL_CLAIM_AMOUNT = 11359.50;
