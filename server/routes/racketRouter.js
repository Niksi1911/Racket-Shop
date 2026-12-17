import express from "express";
import { Racket } from "../models/RacketModel.js";

const racketRouter = express.Router();

const routes = () => {

    racketRouter.route("/sports")
        .get(async (req,res)=>{
            try{
                const sports = await Racket.distinct("sport");
                res.json({ sports: sports})
            }catch(err){
                res.status(500).json({message: err.message});
            }
        });

    racketRouter.route("/rackets")
        .get(async (req, res) => {
            try {
                const query = {};
                if (req.query.sport) {
                    query.sport = req.query.sport;
                }
                const rackets = await Racket.find(query);
                res.json({ rackets: rackets });
            } catch (err) {
                res.status(500).json({ message: err.message });
            }
        });

    racketRouter.route("/rackets/:racketId")
        .get(async (req, res) => {
            try {
                const racket = await Racket.findById(req.params.racketId);
                if (!racket) {
                    return res.status(404).json({ message: "Racket not found" });
                }
                res.json(racket);
            } catch (err) {
                res.status(500).json({ message: err.message });
            }
        });

    return racketRouter;


}

export default routes;