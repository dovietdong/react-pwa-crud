// components/CameraCapture.tsx
import { useState } from "react";

export default function CameraCapture() {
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

            const res = await fetch("https://httpbin.org/post", {
                method: "POST",
                body: form,
            });

            const data = await res.json();
            console.log("UPLOAD RESULT:", data);
            alert("Upload OK (check console)");
        };

        return <button onClick={upload}>📤 Upload ảnh</button>;
    }


    return (
        <div>
            <input
                type="file"
                accept="image/*"
                onChange={onChange}
            />

            {preview && (
                <img
                    src={preview}
                    alt="preview"
                    style={{ width: 200, marginTop: 10 }}
                />
            )}

            {file && <UploadButton file={file} />}
        </div>
    );
}
