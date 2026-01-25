export type Item = {
    id: number;
    sourceId: string | null;

    name: string;
    imageUrl?: string;
    imagePath?: string;
    selfCreated: boolean;

    purchased?: boolean;
    quantity?: number;
};