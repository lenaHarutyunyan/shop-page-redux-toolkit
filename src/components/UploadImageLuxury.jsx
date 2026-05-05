import ImageUploading from "react-images-uploading";

const UploadImageLuxury = ({ images, setImages }) => {
    const maxNumber = 1;

    return (
        <ImageUploading value={images} onChange={setImages} maxNumber={maxNumber} dataURLKey="data_url">
            {({ imageList, onImageUpload, onImageRemove }) => (
                <div className="w-full">
                    <button
                        type="button"
                        onClick={onImageUpload}
                        className="w-full h-40 rounded-2xl border border-dashed border-black/20 bg-[#f7f7f7]
            hover:bg-[#f3f3f3] transition flex flex-col items-center justify-center text-sm text-black/60"
                    >
                        <div className="text-3xl mb-2">🖼️</div>
                        Загрузить фото
                    </button>

                    {imageList.length > 0 && (
                        <div className="mt-4 flex justify-center">
                            <div className="relative">
                                <img src={imageList[0].data_url} className="w-28 h-28 object-cover rounded-2xl shadow" />
                                <button
                                    onClick={() => onImageRemove(0)}
                                    className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-black text-white text-xs flex items-center justify-center hover:bg-red-600 transition"
                                >
                                    ✕
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </ImageUploading>
    );
};

export default UploadImageLuxury;
