import React from 'react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';
import { Button } from './ui/button';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setSearchedQuery } from '@/redux/jobSlice';
import { motion } from "framer-motion";

const category = [
    "Frontend Developer",
    "Backend Developer",
    "Data Science",
    "Graphic Designer",
    "FullStack Developer"
]

const CategoryCarousel = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const searchJobHandler = (query) => {
        dispatch(setSearchedQuery(query));
        navigate("/browse");
    }

    return (
        <div>
            <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 100 }}
        transition={{ duration: 1.5 }}
      >
            <Carousel className="w-full max-w-md mx-auto my-10">
                <CarouselContent >
                    {
                        category.map((cat, index) => (
                            <CarouselItem className=" md:basis-1/2 lg-basis-1/3 ">
                                <Button onClick={()=>searchJobHandler(cat)} variant="outline" className="rounded-full bg-clip-text text-transparent bg-gradient-to-b from-neutral-200 to-neutral-600 hover:text-white ">{cat}</Button>
                            </CarouselItem>
                        ))
                    }
                </CarouselContent>
                <CarouselPrevious className="bg-neutral-700 text-white border-none" />
                <CarouselNext className="bg-neutral-700 text-white border-none" />
            </Carousel>
            </motion.div>
        </div>
    )
}

export default CategoryCarousel