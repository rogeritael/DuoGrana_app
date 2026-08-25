import { formatCentsToBRL } from "./currency"

interface divideProps {
    total: number,
    wage: number,
    expenseValue: number,
}

export function divide({total, wage, expenseValue}: divideProps){
    const percent = wage / total

    const totalToBePaid = expenseValue * percent
    
    return formatCentsToBRL(Math.ceil(totalToBePaid * 100) / 100)
}