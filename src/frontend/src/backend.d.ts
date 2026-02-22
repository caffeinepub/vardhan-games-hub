import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Game {
    thumbnailUrl: string;
    name: string;
    description: string;
    fileSize: bigint;
    category: Category;
    downloads: bigint;
}
export enum Category {
    action = "action",
    battleground = "battleground",
    popular = "popular",
    trending = "trending",
    racing = "racing"
}
export interface backendInterface {
    getAllGames(): Promise<Array<Game>>;
    getGame(name: string): Promise<Game | null>;
    getGamesByCategory(category: Category): Promise<Array<Game>>;
    initialize(): Promise<void>;
}
