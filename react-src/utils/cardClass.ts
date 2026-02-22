class Card {
    name: string;
    cost: number;
    health: number;
    mana: number

    constructor(name: string, cost: number, health : number, mana : number) {
        this.name = name;
        this.health = health;
        this.mana = mana
    }

    static Attack(defender : Card) {
        
    }
}