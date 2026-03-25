export interface PlayerModel {
    id:number;
    name:string;
    club:string;
    nationality:string;
    position:string;
    statistics:{
        overral:number;
        pace:number;
        shooting:number;
        dribbling:number;
    }
}

