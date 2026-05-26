const dynamic = "force-static"


const getCountry = async (id: string) => {
    const res = await fetch(`https://restcountries.com/v3.1/alpha/${id}`,
        {cache:"force-cache"}
    );

    if (!res.ok) {
        throw new Error("Błąd pobierania szczegółów kraju");
    }
    return res.json();
}

export const generateStaticParams = async () => {
    const res = await fetch("https://restcountries.com/v3.1/all?fields=cca3");
    if (!res.ok) {
        throw new Error("Błąd pobierania krajów");
    }
    const countries = await res.json();

    return countries.map((country: any) => ({
        id: country.cca3.toLowerCase(),
    }));
}

export const generateMetadata = async ({ params }: { params: { id: string } }) => {
    const { id } = await params;
    const [country] = await getCountry(id);

    return {
        title: country.name.common,
        description: `Strona z informacjami o kraju ${country.name.common}`,
    }
}


export default async function CountryDetailsPage({ params }: { params: { id: string } }) {
    const { id } = await params;
    const [country] = await getCountry(id);

    return (
        <div>
            <h1>{country.name.official}</h1>
        </div>
    )
}