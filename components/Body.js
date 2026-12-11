import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'


const url = 'http://locahhost:8000/api/employees'

const Body = () => {
   const [employees, setEmployees] = React.useState([])
   const [Loading, setLoading] = React.useState(true)
   const [error, setError] = React.useState(null)
   
   useEffect(() => {
    const fetchData = async () => {
        try {
            const response = await fetch(url)
            const data = await response.json()
            console.log(result.data)
            setEmployees(result.data)
        } catch (error) {
            setError(error)
        } finally {
            setLoading(false)
        }
    }
    fetchData()
   }, [])
   

   if(Loading) {
   return (
   <View>
      <ActivityIndicator />
      <Text>Loading</Text>
    </View>
   )
   }
   if(error) {
    return <Text>Error: {error.message}</Text>
   }

   return (
    <View>
        <FlatList
        data={employees}
        renderItem={({ item }) => <Text>{item.name}</Text>}
        keyExtractor={(item) => item.id.toString()}
        ItemSeparatorComponent={() => (
            <View style={{ height: 10, backgroundColor: 'gray' }} />
        )}
        />
    </View>
    );
}

export default Body 

const styles = StyleSheet.create({})
