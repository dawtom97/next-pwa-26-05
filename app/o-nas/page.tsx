import Counter from "@/common/Counter/Counter";

export default function ONasPage() {


    console.log("Renderowanie komponentu ONasPage")

    return (
        <main className="mx-auto max-w-2xl p-8">

            <Counter/>

            <h1 className="mb-6 text-3xl font-bold">
                O nas
            </h1>
            <p>
                Jesteśmy zespołem pasjonatów technologii, którzy wierzą w moc innowacji i kreatywności. Naszą misją jest tworzenie rozwiązań, które nie tylko spełniają potrzeby naszych klientów, ale także przekraczają ich oczekiwania. Wierzymy, że technologia może zmieniać świat na lepsze, dlatego dążymy do tego, aby nasze produkty były nie tylko funkcjonalne, ale także inspirujące.      </p>
        </main>
    );
}