import { PlayerModel } from "../models/playerModel";
import { statisticsModel } from "../models/statisticsModel";

const database: PlayerModel[] = [ 
    {
        id: 1,
        name: "Messi",
        club: "Inter Miami",
        nationality: "Argentina",
        position: "RW",
        statistics: {
            overral: 91,
            pace: 85,
            shooting: 92,
            dribbling: 95
        }
    },
    {
        id: 2,
        name: "Cristiano",
        club: "Al Nassr",
        nationality: "Portugal",
        position: "ST",
        statistics: {
            overral: 90,
            pace: 83,
            shooting: 93,
            dribbling: 88
        }
    }
];

export const findAllPLayers = async (): Promise<PlayerModel[]> =>{
    return database;
}

export const findPlayerById = async (id:number): Promise <PlayerModel | undefined> => {
    return database.find((player) => player.id===id);
}

export const insertPLayer = async (player: PlayerModel) => {
    database.push(player);
}

export const deletePLayer = async (id: number) => {
   const index = database.findIndex((p)=> p.id === id )
   if(index !== -1){
    database.splice(index,1);
    return true;
   }
   return false;
}

export const findAndModifyPLayer = async (id:number, statistics: statisticsModel): Promise<PlayerModel> =>{
    const playerIndex = database.findIndex(player => player.id === id);
    if(playerIndex !== -1){
        database[playerIndex].statistics = statistics;
    }
    return database[playerIndex];
};