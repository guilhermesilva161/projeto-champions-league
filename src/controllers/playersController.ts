import {Request,Response} from "express";
import * as service from "../services/playersService";
import { statisticsModel } from "../models/statisticsModel";


export const getPlayer = async (req: Request, res: Response) => {
    const HttpResponse = await service.getPlayerService();
        res.status(HttpResponse.statusCode).json(HttpResponse.body);
     
    };

export const getPlayerById = async (req:Request, res: Response) => {
    const id = parseInt(req.params.id as string);
    const httpResponse = await service.getPlayerByIdService(id);
    res.status(httpResponse.statusCode).json(httpResponse.body)
}

export const postPlayer = async (req:Request, res: Response) => {
    const bodyValue = req.body;
    const httpResponse = await service.createPlayerService(bodyValue)
    if(httpResponse){
    res.status(httpResponse.statusCode).json(httpResponse.body)
    }
}

export const deletePlayer = async (req:Request, res: Response) => {
    const id = parseInt(req.params.id as string);
    const httpResponse = await service.deletePlayerService(id)
    if(httpResponse){
    res.status(httpResponse.statusCode).json(httpResponse.body)
    }
}

export const updatePLayer = async(req:Request, res: Response) =>{
    const id = parseInt(req.params.id as string);
    const bodyValue: statisticsModel = req.body;
    const httpResponse = await service.updatePLayerService(id,bodyValue);
    res.status(httpResponse.statusCode).json(httpResponse.body)
}