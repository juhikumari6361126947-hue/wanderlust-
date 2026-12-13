const Listing = require("./models/listing.js");


const isLoggedIn = (req, res, next) => {

    if (!req.isAuthenticated()) {

        req.session.redirectUrl =
            req.originalUrl;

        req.flash(
            "error",
            "You must be logged in!"
        );

        return res.redirect("/login");
    }

    next();
};


const isOwner = async (req, res, next) => {

    const { id } = req.params;

    const listing =
        await Listing.findById(id);

    if (!listing) {

        req.flash(
            "error",
            "Listing not found!"
        );

        return res.redirect("/listings");
    }

    if (!listing.owner) {

        req.flash(
            "error",
            "Owner information not available!"
        );

        return res.redirect(`/listings/${id}`);
    }

    if (
        !listing.owner.equals(req.user._id)
    ) {

        req.flash(
            "error",
            "You don't have permission to do that!"
        );

        return res.redirect(`/listings/${id}`);
    }

    next();
};

const saveRedirectUrl = (req, res, next) => {

    if (req.session.redirectUrl) {

        res.locals.redirectUrl =
            req.session.redirectUrl;

        delete req.session.redirectUrl;
    }

    next();
};


module.exports = {
    isLoggedIn,
    isOwner
};