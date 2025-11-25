function TicketDesk() {
    let tickets = [
        {id: 1, title: "Printer error", priority: "high", open: true},
        {id: 2, title: "Login fails", priority: "medium", open: false},
        {id: 3, title: "Slow network", priority: "high", open: true},
        {id: 4, title: "Keyboard broken", priority: "low", open: true}
    ];

    // TODO: devolver objeto con las operaciones
    let addTicket = (title, priority) => {
        let ticket = {id: tickets.length, title: title, priority: priority, open: false};
        tickets.push(ticket);
    };
    let closeTicket = (id) => {
        tickets.map(ticket => {
            if (ticket.id === id) ticket.open = false
        })
    };
    let filterOpen = () => {
        let listOpens = tickets.filter(ticket => ticket.open);
        for (let ticket of listOpens) {
            console.log(`ticket: ${ticket.id} || title: ${ticket.title} || priority: ${ticket.priority}`);
        }
    };
    let hasHighPriorityOpen = () => {
        return tickets.some(ticket => ticket.open && ticket.priority == "high");
    };
    let findById = (id) => {
        return tickets.find(ticket => ticket.id === id);
    };
    let summary = () => {
        let list = {"low":0, "medium":0, "high":0};
        for (let prio in list) {
            let x = tickets.reduce((cont, ticket) => {
                if (ticket.open && ticket.priority == prio) {
                    cont++;
                }
                return cont;
            },0);
            list[prio]=x;
        }
        console.log(list);
    };
    return{addTicket,closeTicket,filterOpen,hasHighPriorityOpen,findById,summary};
}
const ticketController = TicketDesk();
ticketController.summary();