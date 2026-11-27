import './SingleReview.css';
import FullStar from '../../assets/icons/review-fullstar.svg?react';
import HalfStar from '../../assets/icons/review-halfstar.svg?react';
import EmptyStar from '../../assets/icons/review_emptystar.svg?react';
import {ratingHelper} from '../../helpers/ratingHelper.js'

function singleReview(props) {
    const ratingStarsArray = ratingHelper(props.rating);
    return (
        <article className="review-block">
            <div className="review-block-header">
                <img src={props.image} alt={props.name} className="review-image" />
                <h3>{props.name}</h3>
            </div>
            <span className="review-rating">
                {ratingStarsArray.map((starType,index) => (
                    <span key={index}>
                        {starType === "full" && <FullStar />}
                        {starType === "half" && <HalfStar />}
                        {starType === "empty" && <EmptyStar />}
                    </span>
                ))}
                        </span>
            <blockquote className="review-content">
                {props.children}
            </blockquote>
        </article>
    );
}

export default singleReview;