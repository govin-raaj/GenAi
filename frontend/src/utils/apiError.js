const getNestedErrorMessage = (payload) => {
    if (!payload) return null

    if (typeof payload === 'string') {
        return payload
    }

    if (payload.message) {
        return payload.message
    }

    if (payload.error) {
        return payload.error
    }

    if (payload.detail) {
        if (typeof payload.detail === 'string') {
            return payload.detail
        }

        if (typeof payload.detail === 'object') {
            if (payload.detail.message) {
                return payload.detail.message
            }

            if (payload.detail.error) {
                return payload.detail.error
            }

            if (Array.isArray(payload.detail)) {
                return payload.detail
                    .map((item) => typeof item === 'string' ? item : item.msg || item.message)
                    .filter(Boolean)
                    .join(', ')
            }
        }
    }

    if (payload.errors) {
        if (typeof payload.errors === 'string') {
            return payload.errors
        }

        if (Array.isArray(payload.errors)) {
            return payload.errors
                .map((item) => typeof item === 'string' ? item : item.msg || item.message)
                .filter(Boolean)
                .join(', ')
        }
    }

    return null
}

export const getApiErrorMessage = (error, fallback = 'Something went wrong. Please try again.') => {
    if (!error) {
        return fallback
    }

    const messageFromPayload = getNestedErrorMessage(error.response?.data)
    if (messageFromPayload) {
        return messageFromPayload
    }

    if (typeof error.message === 'string' && error.message.trim()) {
        const lowerMessage = error.message.toLowerCase()
        if (!lowerMessage.includes('network error') && !lowerMessage.includes('request failed with status code')) {
            return error.message
        }
    }

    if (error.request && !error.response) {
        return 'Unable to reach the server. Please check your connection and try again.'
    }

    return fallback
}
