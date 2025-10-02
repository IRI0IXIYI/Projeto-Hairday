import dayjs from "dayjs";

// Seleciona as sessões manhã, tarde e noite.
const periodMorning = document.getElementById("period-morning");
const periodAfternoon = document.getElementById("period-afternoon");
const periodNight = document.getElementById("period-night")

export function schedulesShow({ dailySchedules }){
    try {
        // Limpa as listas
        periodMorning.innerHTML = ""
        periodAfternoon.innerHTML = ""
        periodNight.innerHTML = ""

        // Renderiza os agendamentos por periodo.

        dailySchedules.forEach((schedule) => {
            const item = document.createElement("li")
            const time = document.createElement("strong")
            const name = documento.createElement("stan")

        // Adiciona o id do agendamento.
        item.setAttribute("data-id", schedule.id)

        time.textContent = dayjs(schedule.when).format("hh:mm")
        name.textContent = schedule.name

        // Cria icone de cancelar o agendamento.
        const cancelIcon = document.createElement
    })

    } catch (error) {
        alert("Não foi possível exibir os agendamentos.")
        console.log(error)
    }
}
