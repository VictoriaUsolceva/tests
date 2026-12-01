import { ErrorRequestHandler } from 'express'

const errorHandler: ErrorRequestHandler = (err, _req, res, next) => {
    const statusCode = err.statusCode || 500
    const message =
        statusCode === 500 ? 'На сервере произошла ошибка' : err.message
    console.log(err)

    res.statusMessage = message
    res.status(statusCode).send({ message })
    // res.status(statusCode).send({ message })

    next()
}

export default errorHandler
