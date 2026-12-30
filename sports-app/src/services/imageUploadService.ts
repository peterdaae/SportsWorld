import axios, { type AxiosResponse } from "axios";
import { BASE_URL } from '../global'

export interface IImageUploadResponse {
  fileName: string;
}

const ImageUploadService = (() => {

  /* 
    ImageUploadService:
    Handles uploading image files to the API using Axios.
    Sends the image as multipart/form-data and returns the server’s response,
    which includes the uploaded file name.
  */

  //Uses IFFE
  const uploadImage = async (
    image: File
  ): Promise<AxiosResponse<IImageUploadResponse>> => {
    const formData = new FormData();
    formData.append("file", image);

    try {
      const result = await axios.post<IImageUploadResponse>(`${BASE_URL}/uploadImage`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return result;
    } finally {
      formData.delete("file");
    }
  };

  return {
    uploadImage,
  };
})();

export default ImageUploadService;