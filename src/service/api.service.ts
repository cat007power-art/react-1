import type {PostModel} from "../models/PostModel.ts";

const endPointPosts = "https://jsonplaceholder.typicode.com/posts";

export const loadPosts = async (): Promise<PostModel[]> => {
    const response = await fetch(endPointPosts);

    if (!response.ok) {
        throw new Error(String(response.status));

    }

    return await response.json();
};