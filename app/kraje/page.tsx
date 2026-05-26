import Link from "next/link";



const getCountries = async () => {
    const res = await fetch("https://restcountries.com/v3.1/all?fields=name,capital,currencies,cca3");

    if (!res.ok) {
        throw new Error("Błąd pobierania krajów");
    }

    return res.json();
}


export default async function CountriesPage() {

    const countries = await getCountries();

    return (
        <div>
            <h1>Strona z krajami</h1>

            <div>
                {countries.map((country: any) => (
                    <div key={country.name.common}>
                        <Link href={`/kraje/${country.cca3.toLowerCase()}`}>{country.name.common}</Link>
                    </div>
                ))}
            </div>
        </div>
    )

}