import { useRef, useState } from "react";

export default function ImagePicker() {
    const cameraRef = useRef<HTMLInputElement>(null);
    const galleryRef = useRef<HTMLInputElement>(null);

    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);

    const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const f = e.target.files?.[0];
        if (!f) return;

        setFile(f);
        setPreview(URL.createObjectURL(f));
    };

    function UploadButton({ file }: { file: File }) {
        // @ts-ignore
        const upload = async () => {
            const form = new FormData();
            form.append("file", file);

            await fetch("https://httpbin.org/post", {
                method: "POST",
                body: form,
            });

            alert("Upload OK");
        };

        return <button onClick={upload}>📤 Upload</button>;
    }


    return (
        <div>
            {/* Hidden inputs */}
            <input
                ref={cameraRef}
                type="file"
                accept="image/*"
                capture="environment"
                hidden
                onChange={onChange}
            />

            <input
                ref={galleryRef}
                type="file"
                accept="image/*"
                hidden
                onChange={onChange}
            />

            {/* Buttons */}
            <button onClick={() => cameraRef.current?.click()}>
                📸 Chụp ảnh
            </button>

            <button onClick={() => galleryRef.current?.click()}>
                🖼️ Chọn từ thư viện
            </button>

            {/* Preview */}
            {preview && (
                <div>
                    <img src={preview} alt="preview" width={200} />
                </div>
            )}

            {file && <UploadButton file={file} />}
        </div>
    );
}
