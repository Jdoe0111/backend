interface Data {
    [key: string]: string
}

interface RequestAttributes {
    endpoint: string
    method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE"
    body: Data[]
}

const request = ({ endpoint, method, body }: RequestAttributes) => {
    
}

export default request