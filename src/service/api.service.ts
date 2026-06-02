import type {CommentModel} from "../models/CommentModel.ts";

const endPointComments = "https://jsonplaceholder.typicode.com/comments";

export const loadComments = async (): Promise<CommentModel[]> => {
    const response = await fetch(endPointComments);

    if (!response.ok) {
        throw new Error();
    }
    return await response.json();
};
