const getHome = (req, res) => {
    res.status(200).json({message: "Hello World"});
};

const postHome = (req, res) => {
    console.log(req.query);
    console.log(req.body);
    console.log(req.headers)
    res.status(200).json({message: "POST message received"});
};

module.exports = {getHome, postHome};