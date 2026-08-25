import { Colors } from "@/constants/Colors";
import { useEffect, useState } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { formatCentsToBRL } from "../helpers/currency";
import { divide } from "../helpers/divide";
import expensesStore from "../store/expensesStore";
import userStore from "../store/userStore";

export default function OverviewFigure(){
    const { user, housemate } = userStore()
    const { expenses } = expensesStore()
    const [userPart, setUserPart] = useState<number>(0)
    const [userWage, setUserWage] = useState<number>(0)
    const [housematePart, setHousematePart] = useState<number>(0)
    const [housemateWage, setHousemateWage] = useState<number>(0)
    const [total, setTotal] = useState<number>(0)

    useEffect(() => {
        if(!user) return

        const total = expenses ?    
        expenses.reduce((acc, expense) => {
            return acc + expense.value;
        }, 0)
        :
        0

        const value = divide({
            wage: user.wage,
            total: user.wage + (housemate ? housemate?.wage : 0),
            expenseValue: total
        })

        setTotal(total)
        setUserWage(user.wage)

        const isNan = Number.isNaN(Number(value.replaceAll('R$', '').replaceAll('.','').replaceAll(',','').trim()))
        setUserPart(isNan ? 0 : Number(value.replaceAll('R$', '').replaceAll('.','').replaceAll(',','').trim()))

        if(housemate){
            const value = divide({
                wage: housemate.wage,
                total: user.wage + (housemate ? housemate?.wage : 0),
                expenseValue: total
            })

            setHousemateWage(housemate.wage)
            setHousematePart(Number(value.replaceAll('R$', '').replaceAll('.','').replaceAll(',','').trim()))
        }
    })
    return (
        <View style={styles.figureContainer}>
            <Image style={[styles.papercut, {top: -20}]} source={require('@/assets/images/figures/papercut.png')} />
            <View style={styles.infos}>
                <Text style={styles.infosHeader}><Text style={{ color: Colors.grass }}>Re</Text>sumo</Text>
                <View style={{ paddingHorizontal: 30, paddingVertical: 34, gap: 14}}>
                    <View>
                        <Text style={styles.infosLabel}>Sua renda</Text>
                        <Text>{formatCentsToBRL(userWage)}</Text>
                    </View>
                    {
                        housemate &&
                        <View>
                            <Text style={styles.infosLabel}>Renda do parceiro</Text>
                            <Text>{formatCentsToBRL(housemateWage)}</Text>
                        </View>
                    }
                    <View>
                        <Text style={styles.infosLabel}>Sua parte</Text>
                        <Text>{formatCentsToBRL(userPart)}</Text>
                    </View>
                    {
                        housemate &&
                        <View>
                            <Text style={styles.infosLabel}>Parte do parceiro</Text>
                            <Text>{formatCentsToBRL(housematePart)}</Text>
                        </View>
                    }
                </View>
            </View>
            <Image style={{ width: '100%' }} source={require('@/assets/images/figures/papercut_middle.png')} />
            <View style={styles.summary}>
                <Text style={styles.summaryText}>Total em despesas</Text>
                <Text style={styles.summaryValue}>{formatCentsToBRL(total)}</Text>
            </View>
            <Image style={[styles.papercut, {bottom: -20, transform: [{ rotate: '180deg' }]}]} source={require('@/assets/images/figures/papercut.png')} />
        </View>
    )
}

const styles = StyleSheet.create({
    figureContainer: {
        minHeight: 60,
    },
    papercut: {
        width: '100%',
        height: 20,
        position: 'absolute',
    },
    infos: {
        minHeight: 60,
        backgroundColor: Colors.pastel,
    },
    infosLabel: {
        color: '#848484',
        fontSize: 16,
        fontWeight: 500
    },
    infosValue: {
        color: '#848484',
        fontSize: 16
    },
    infosHeader: {
        fontSize: 26,
        fontWeight: 'bold',
        textTransform: 'uppercase',
        textAlign: 'center',
        padding: 14,
        borderBottomWidth: 1,
        borderStyle: 'dashed',
        borderColor: '#CCCCCC',
    },
    summary: {
        paddingBottom: 20,
        paddingTop: 10,
        backgroundColor: Colors.pastel,
    },
    summaryText: {
        fontSize: 16,
        marginBottom: 2,
        paddingLeft: 40
    },
    summaryValue: {
        fontSize: 30,
        textAlign: 'center'
    },
});