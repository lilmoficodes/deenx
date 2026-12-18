import type { FastifyReply, FastifyRequest } from "fastify";
import type { SurahList } from "../../types/surah.list.type";
export const getSurahList = async (request: FastifyRequest, reply: FastifyReply) : Promise<SurahList> => {
    const url: string = "https://api.alquran.cloud/v1/surah";
    const response = await fetch(url);
    const result : SurahList = await response.json() as SurahList;
    console.log(result.data);
    return result;
}