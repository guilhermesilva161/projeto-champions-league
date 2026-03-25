import {Request,Response} from "express";
import * as service from "../services/clubServices";

export const getClub = async (req: Request, res: Response) => {
    const HttpResponse = await service.getClubService();
        res.status(HttpResponse.statusCode).json(HttpResponse.body);
     
    };