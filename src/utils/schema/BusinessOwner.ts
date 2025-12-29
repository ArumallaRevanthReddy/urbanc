export const BusinessOwnerLoginSchema = {
    type: 'object',
    properties: {
        email: {
            type: 'string',
            required: true
        },
        password: {
            type: 'string',
            required: true
        }
    }
}

export const BusinessOwnerRegisterSchema = {
    type: 'object',
    properties: {
        email: {
            type: 'string',
            required: true
        },
        password: {
            type: 'string',
            required: true
        },
        role: {
            type: 'string',
            required: true
        }
    }
}