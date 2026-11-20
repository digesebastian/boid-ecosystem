import * as PIXI from 'pixi.js';
import { randomVector, Vector, zeroVector } from './vector';
import { Theme } from './colorTheme';
import { randomEntry } from './helperFunctions';
import { Settings } from './settings';

export class Insect {
    public position: Vector;
    public sprite: PIXI.Sprite;
    
    private lifetime: number;
    private velocity: Vector = zeroVector();

    constructor(
        texture: PIXI.Texture<PIXI.TextureSource<any>>,
        x: number,
        y: number
    ) {
        const xPos = Math.round(x);
        const yPos = Math.round(y);
        this.position = new Vector(xPos, yPos);
        this.steerRandomly();

        this.lifetime = this.calculateLifetime();

        this.sprite = new PIXI.Sprite(texture);
        const insectColors: PIXI.ColorSource[] = [Theme.insect1, Theme.insect2, Theme.insect3];
        const randomColor = randomEntry(insectColors);
        this.sprite.tint = randomColor;
        this.sprite.x = xPos;
        this.sprite.y = yPos;
    }

    private calculateLifetime(): number {
        return Settings.INSECT_LIFETIME_MIN + Math.random() * (Settings.INSECT_LIFETIME_MAX-Settings.INSECT_LIFETIME_MIN)
    }

    private steerRandomly() {
        var direction = randomVector();
        this.velocity = direction;
        this.velocity.normalize();
        this.velocity.scale(Settings.INSECT_SPEED);
    }

    update(insects: Insect[], ownIndex: number) {
        var wantsToMove = Math.random() <= Settings.INSECT_CHANCE_TO_MOVE;
        if (wantsToMove) {
            this.steerRandomly();
        }

        this.position.add(this.velocity);
        this.sprite.x = this.position.x;
        this.sprite.y = this.position.y;

        this.lifetime--
        if (this.lifetime <= 0) {
            this.sprite.destroy();
            insects.splice(ownIndex, 1)
        }
    }

    wantsToDuplicate(): boolean {
        return Math.random() <= Settings.INSECT_CHANCE_TO_DUPLICATE;
    }
}
