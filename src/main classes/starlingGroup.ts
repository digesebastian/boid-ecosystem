import { Starling } from "./starling";

export class StarlingGroup {
    private members: Starling[];

    constructor(starlings: Starling[]) {
        this.members = starlings;
    }

    public merge(otherGroup: StarlingGroup): void {
        this.members = this.members.concat(otherGroup.members);
    }

    public getMembers(): Starling[] {
        return this.members;
    }

    public isSingleStarlingGroup(): boolean {
        return this.members.length === 1;
    }
}
