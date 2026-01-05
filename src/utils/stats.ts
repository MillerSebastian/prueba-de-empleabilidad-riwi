import { Character } from "@/types/characters.types";

export interface Stats {
    total: number;
    alive: number;
    dead: number;
    unknown: number;
}

export const calculateStats = (list: Character[]): Stats => {
    const alive = list.filter(c => c.status === 'Alive').length;
    const dead = list.filter(c => c.status === 'Dead').length;
    const unknown = list.filter(c => c.status === 'unknown').length;

    return {
        total: list.length,
        alive,
        dead,
        unknown,
    };
};
