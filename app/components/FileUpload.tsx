"use client" // This component must be a client component

import {
    ImageKitAbortError,
    ImageKitInvalidRequestError,
    ImageKitServerError,
    ImageKitUploadNetworkError,
    upload,
} from "@imagekit/next";
import { useRef, useState } from "react";

interface FileUploadProps {
    onSuccess: (res: any) => void
    onProgressUpload?: (progress: number) => void
    fileType?: "image" | "video"
}

const FileUpload = ({
    onSuccess,
    onProgressUpload,
    fileType
}: FileUploadProps) => {

    const [uploading, setUploading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    //validation

    const validateFile = (file: File) => {
        if (fileType === "video") {
            if (!file.type.startsWith("video/")) {
                setError("Please upload a valid video type file")
                return false;
            }
        }

        if (file.size > 100 * 1024 * 1024) {
            setError("File size must be less than 100 MB")
            return false;
        }
        return true;
    }

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {

        console.log("files ", e.target.files)

        const file = e.target.files?.[0]

        if (!file || !validateFile(file)) return;

        setUploading(true)
        setError(null)

        try {
            const imagekitAuthRes = await fetch("/api/auth/imagekit-auth")
            const res = await imagekitAuthRes.json()

            console.log("res imgkit auth res: ", res)

            const { token, signature, expire, publicKey } = res
            const uploadedResponse = await upload({
                // Authentication parameters
                file,
                expire,
                token,
                signature,
                publicKey,

                fileName: file.name, // Optionally set a custom file name
                // Progress callback to update upload progress state
                onProgress: (event) => {
                   if(event.lengthComputable && onProgressUpload){
                    const percentage = (event.loaded / event.total) * 100
                    onProgressUpload(Math.round(percentage))
                   }
                },
                // // Abort signal to allow cancellation of the upload if needed.
                // abortSignal: abortController.signal,
            })

            console.log("uploaded video response", uploadedResponse)

            onSuccess(uploadedResponse)

        } catch (error: any) {
            console.log("Upload Failed", error)
            setError(error)

        }finally{
            setUploading(false)
        }
    }


    return (
        <>
            <input type="file"
                accept={fileType === "video" ? "video/*" : "image/*"}
                onChange={handleFileChange}
            />
            {uploading && <span>Uploading...</span>}
            {error && <span>{error}</span>}
        </>
    );
};

export default FileUpload;