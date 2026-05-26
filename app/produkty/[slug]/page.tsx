"use client"
import { useParams, useSearchParams } from "next/navigation";

export default function ProductDetailsPage () {
    const params = useParams();
    const searchParams = useSearchParams();

    console.log(params);
    console.log(searchParams.getAll("test"));

    return (
        <div>
            <h1>Strona z produktem</h1>
        </div>
    )
}