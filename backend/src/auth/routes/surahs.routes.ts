import type { FastifyInstance } from "fastify";
import { getSurahList } from "../../controllers/get.surah.list";
export const surahRoutes = async (fastify : FastifyInstance) =>{
fastify.get("/get/surah-list", getSurahList);
}