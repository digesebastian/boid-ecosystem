import { Insect } from "./insect";
import { Settings } from "../settings";

const CELL_SIZE = Settings.INSECT_GRID_CELL_SIZE;

export class InsectGrid {
    
    private grid: Map<string, Insect[]>;

    constructor() {
        this.grid = new Map<string, Insect[]>();
    }

    public addInsect(insect: Insect) {
        const col = Math.floor(insect.position.x / CELL_SIZE);
        const row = Math.floor(insect.position.y / CELL_SIZE);
        const key = `${col},${row}`;

        let bucket = this.grid.get(key);
        if (!bucket) {
            bucket = [];
            this.grid.set(key, bucket);
        }
        bucket.push(insect);
    }
}