import { Button } from "@medusajs/ui";
// import { Document, Page, PDFDownloadLink, PDFViewer, StyleSheet, Text, View,  } from "@react-pdf/renderer"

const OrderSummary = ({ data }) => {
    // const styles = StyleSheet.create({
    //     page: {
    //         // flexDirection: 'row',
    //         // backgroundColor: '#E4E4E4'
    //     },
    //     section: {
    //         // margin: 10,
    //         // padding: 10,
    //         // flexGrow: 1
    //     }
    // });
    // const Summary = () => (
        // <Document>
        //     <Page size="A1" style={styles.page}>
        //         <View style={styles.section}>
        //             Expéditeur :
        //             Paradyally
        //             <ul>
        //                 <li>Adresse : Diar Andalous N°03 GH. 1 A Imm. 11 Magasin</li>
        //                 <li>N°4 CASABLANCA 20180</li>
        //                 <li>Contact : 0520572630 - 0660212820</li>
        //             </ul>
        //         </View>
        //         <View>
        //             Destinataire :
        //             <ul>
        //                 <li>{ data.customer.first_name } { data.customer.last_name }</li>
        //                 <li>{ "address" }</li>
        //                 <li>{ data.customer.phone }</li>
        //             </ul>
        //         </View>
        //     </Page>
        // </Document>
    // )
    return (
        <div className="flex flex-col space-y-4">
            {/* <Summary />
            <PDFDownloadLink document={ <Summary /> }>
                <Button>Download</Button>
            </PDFDownloadLink> */}
        </div>
    )
}

export default OrderSummary