import * as PIXI from 'pixi.js';
import { randomVector, Vector, zeroVector } from './vector';
import { Theme } from './colorTheme';
import { getColorComponents, ColorComponents, randomEntry } from './helperFunctions';
import { Settings } from './settings';

export class Insect {
    public position: Vector;
    public sprite: PIXI.Sprite;
    
    private lifetime: number;
    private velocity: Vector = zeroVector();
    private blinkCooldownLeft: number;
    private hasBlinkedRecently: boolean = false;
    private originalColor: PIXI.ColorSource;
    private originalColorComponents: ColorComponents;
    private blinkColorComponents: ColorComponents = getColorComponents(Theme.insectBlink);

    constructor(
        texture: PIXI.Texture<PIXI.TextureSource<any>>,
        x: number,
        y: number
    ) {
        const xPos = Math.round(x);
        const yPos = Math.round(y);
        this.position = new Vector(xPos, yPos);
        this.steerRandomly();

        this.blinkCooldownLeft = Settings.INSECT_BLINK_COOLDOWN;
        this.lifetime = this.calculateLifetime();

        this.sprite = new PIXI.Sprite(texture);
        const insectColors: PIXI.ColorSource[] = [Theme.insect1, Theme.insect2, Theme.insect3];
        const randomColor = randomEntry(insectColors);
        this.originalColor = randomColor;
        this.originalColorComponents = getColorComponents(randomColor.toString());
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

        this.handleBlink();

        this.lifetime--
        if (this.lifetime <= 0) {
            this.sprite.destroy();
            insects.splice(ownIndex, 1)
        }
    }

    private handleBlink() {
        if (this.hasBlinkedRecently) {
            this.blinkCooldownLeft--;
            if (this.blinkCooldownLeft <= 0) {
                this.sprite.tint = this.originalColor;
                this.hasBlinkedRecently = false;
                this.blinkCooldownLeft = Settings.INSECT_BLINK_COOLDOWN;
            } else {
                const blinkProgress = 1 - (this.blinkCooldownLeft / Settings.INSECT_BLINK_COOLDOWN);
                const flashAmount = 1 - blinkProgress; // Amount of blink color to mix in (1 at start, 0 at end)

                // Mix the original color and blink color based on the flash amount
                const r = Math.round(this.originalColorComponents.r + (this.blinkColorComponents.r - this.originalColorComponents.r) * flashAmount);
                const g = Math.round(this.originalColorComponents.g + (this.blinkColorComponents.g - this.originalColorComponents.g) * flashAmount);
                const b = Math.round(this.originalColorComponents.b + (this.blinkColorComponents.b - this.originalColorComponents.b) * flashAmount);

                this.sprite.tint = (r << 16) | (g << 8) | b;
            }
        } else {
            var wantsToBlink = Math.random() <= Settings.INSECT_CHANCE_TO_BLINK;
            if (wantsToBlink) {
                this.sprite.tint = Theme.insectBlink; // Change color to white
                this.hasBlinkedRecently = true;
            }
        }
    }

    wantsToDuplicate(): boolean {
        return Math.random() <= Settings.INSECT_CHANCE_TO_DUPLICATE;
    }
}
