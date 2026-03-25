import * as HttpResponse from "../utils/http-helper"
import * as PlayerRepository from "../repository/playersRepository";
import { PlayerModel } from "../models/playerModel";
import { statisticsModel } from "../models/statisticsModel";
export const getPlayerService = async () => {

    const data = await PlayerRepository.findAllPLayers();
    let response = null;
      
    if(data){
        response = await HttpResponse.ok(data);
    }else {
        response = await HttpResponse.noContent();

    }
    return response;     

};

export const getPlayerByIdService = async  (id: number) => {
    const data = await PlayerRepository.findPlayerById(id);
    let response = null;
    if(data){
        response = await  HttpResponse.ok(data);

    }else{
        response = await HttpResponse.noContent();
    }
    return response;
}

export const createPlayerService = async (player: PlayerModel) => {
    let response = null;

    if(Object.keys(player).length !== 0){
        await PlayerRepository.insertPLayer(player)
        response = await HttpResponse.created()
    }else{
        response = await HttpResponse.badRequest() 
    }    
    return response;
}

export const deletePlayerService = async (id: number ) => {
    let response = null
    const isDeleted = await PlayerRepository.deletePLayer(id)

    if(isDeleted){
        response= await HttpResponse.ok({message: "Delete"})
    }else{
        response = await HttpResponse.badRequest();
    }

    return response;
}

export const updatePLayerService = async (id: number, statistics: statisticsModel ) => {
    const data = await PlayerRepository.findAndModifyPLayer(id, statistics)
    let response = null

    if(Object.keys(data).length === 0 ){
        response = await HttpResponse.badRequest();
    }else {
        response = await HttpResponse.ok(data);
    }
    return response;
}