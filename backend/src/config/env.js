require("dotenv").config();

if (!process.env.PORT) {
    throw new Error("El puerto no está definido");
}

const PORT = Number(process.env.PORT);

module.exports = {
    PORT
};