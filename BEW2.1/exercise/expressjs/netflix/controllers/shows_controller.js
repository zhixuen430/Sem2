const Show = require("../models/Show")

exports.addNewShow = (req, res) => {
    const newShow = new Show(req.body)
    newShow.save()
    res.json(newShow)
}

exports.updateShow = async (req, res) => {
    const showId = req.params.id
    const show = await Show.findById(showId)

    const {title, creator, premiere_year, end_year, seasons, genre, rating} = req.body

    if(title !== undefined) show.title = title
    if(creator !== undefined) show.creator = creator
    if(premiere_year !== undefined) show.premiere_year = premiere_year
    if(end_year !== undefined) show.end_year = end_year
    if(seasons !== undefined) show.seasons = seasons
    if(genre !== undefined) show.genre = genre
    if(rating !== undefined) show.rating = rating

    await show.save()
    res.json(show)
}

exports.deleteShow = async (req, res) => {
    const showId = req.params.id
    const show = await Show.findByIdAndDelete(showId)
    const existingShows = await Show.find() // Add this
    
    const response= {
        message: "Show Deleted", 
        deletedShow: show,
        existingShows: existingShows // Add this
    }
    res.json(response)
}

// Now that you can delete, you also formed your response object
// Can you add 1 more thing to the response object?
// Add the new set of data after deletion

// exports.getAllShows = async (req, res) => {
//     // const {genre, rating, premiere_year} = req.query
//     // const filter = {}

//     // if(genre) filter.genre = genre
//     // if(rating) filter.rating = {$gt: rating}
//     // if(premiere_year) filter.premiere_year = {$gt: premiere_year}

//     const shows = await Show.find() // const shows = await Show.find(filter)
//     res.json(shows)
// }

exports.getOneShow = async (req, res) => {
    const showId = req.params.id
    const show = await Show.findById(showId)

    res.json(show)
}

// exports.getShowGenre = async (req, res) => {
//     const genre = req.query.genre
//     const shows = await Show.find({ genre: genre})
//     res.json(shows)
//     // res.json(await Show.find({ genre: genre}))
// }

// exports.getShowByMinimumRating = async (req, res) => {
//     const minRating = req.query.rating
//     const shows= await Show.find({rating: { $gte: minRating}})
//     res.json(shows)
//     // res.json(await Show.find({ rating: {&gte: req.query.rating }}))
// }

// exports.getshowByMinPremiereYear = async (req, res) => {
//     const minYear = req.query.premiere_yearconst 
//     const shows = await Show.find({ premiere_year: {$gte: minYear}})
//     res.json(shows)
// }

exports.getShows = async (req, res) => {
    const { genre, rating, premiere_year } = req.query
    const requestQuery = {}
    
    if(genre !== undefined) requestQuery.genre = genre
    if(rating !== undefined) requestQuery.rating = { $gte: rating}
    if(premiere_year !== undefined) requestQuery.premiere_year = { $gte: premiere_year}

    const shows = await Show.find(requestQuery)
    res.json(shows)
}