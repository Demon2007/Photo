import axios from "axios";
import { useEffect, useRef, useState } from "react";
import Webcam from "react-webcam";

interface IPhoto {
  url: string;
}

const App = () => {
  const webcameraRef = useRef<null | Webcam>(null);
  const [imageURL, setImageURL] = useState<string>("");
  const [pictures, setPictures] = useState([]);
  const getScreenShot = () => {
    const imageURL = webcameraRef.current?.getScreenshot();
    setImageURL(imageURL!);
  };

  const sendPicture = async () => {
    try {
      const blob = await fetch(imageURL).then((res) => res.blob());
      const formData = new FormData();
      formData.append("file", blob, "photo.jpg");

      const response = await axios.post(
        "https://6cea0b3246a6c54f.mokky.dev/uploads",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      await axios.post(
        "https://api-crud.elcho.dev/api/v1/64913-c8800-c01fa/fs-16-pictures",
        response.data
      );

      console.log(response);

      console.log(blob);
    } catch (error) {
      console.log(error);
    }

    const getPicturesFromApi = async () => {
      const { data } = await axios.get(
        "https://api-crud.elcho.dev/api/v1/64913-c8800-c01fa/fs-16-pictures"
      );
      setPictures(data.data);
    };
    useEffect(() => {
      getPicturesFromApi();
    }, []);
  };
  return (
    <div>
      <div className="camera">
        <Webcam ref={webcameraRef} />
        <button onClick={getScreenShot}>Shot</button>
        <button onClick={sendPicture}>Send Picture</button>
        <img src={imageURL} alt="" />
      </div>
      <div className="list">
        {pictures.map((item: IPhoto) => (
          <img src={item.url} alt="" />
        ))}
      </div>
    </div>
  );
};

export default App;
