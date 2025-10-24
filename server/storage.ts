import { type User, type InsertUser, type GameSpin, type InsertGameSpin } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  recordGameSpin(spin: InsertGameSpin): Promise<GameSpin>;
  getGameSpinStats(): Promise<{ totalSpins: number; totalAmount: number; averageAmount: number }>;
  getAllGameSpins(): Promise<GameSpin[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private gameSpins: Map<string, GameSpin>;

  constructor() {
    this.users = new Map();
    this.gameSpins = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async recordGameSpin(insertSpin: InsertGameSpin): Promise<GameSpin> {
    const id = randomUUID();
    const spin: GameSpin = {
      id,
      totalAmount: insertSpin.totalAmount,
      timestamp: new Date(),
    };
    this.gameSpins.set(id, spin);
    return spin;
  }

  async getGameSpinStats(): Promise<{ totalSpins: number; totalAmount: number; averageAmount: number }> {
    const spins = Array.from(this.gameSpins.values());
    const totalSpins = spins.length;
    const totalAmount = spins.reduce((sum, spin) => sum + spin.totalAmount, 0);
    const averageAmount = totalSpins > 0 ? totalAmount / totalSpins : 0;
    
    return {
      totalSpins,
      totalAmount,
      averageAmount,
    };
  }

  async getAllGameSpins(): Promise<GameSpin[]> {
    return Array.from(this.gameSpins.values()).sort(
      (a, b) => b.timestamp.getTime() - a.timestamp.getTime()
    );
  }
}

export const storage = new MemStorage();
