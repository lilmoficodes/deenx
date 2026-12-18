export type Surah = {
        number: number,
        name: string,
        englishName: string,
        englishNameTranslation: string,
        numberOfAyahs: number,
};
export type SurahList = {
        data : Surah[]
}