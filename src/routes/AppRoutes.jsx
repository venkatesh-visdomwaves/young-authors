import React from "react";
import { Routes, Route } from "react-router-dom";

// Pre-existing Custom Pages
import Home from "../pages/aboutUs/Home";
import OurMission from "../pages/aboutUs/OurMission";
import YoungWritersPad from "../pages/writingSpace/YoungWritersPad";
import BookMarketplace from "../pages/books/bookMarketplace";
import AuthorProfile from "../pages/authors/AuthorProfile";
import BookDetails from "../pages/books/BookDetails";
import SignIn from "../components/SignIn";
import SignUp from "../components/SignUp";
import Account from "../pages/Account";



// Pre-existing Pages matching Navbar Structure
import OurStory from "../pages/aboutUs/OurStory";
import OurPublisher from "../pages/aboutUs/OurPublisher";

import IntroductionToWriting from "../pages/learning/IntroductionToWriting";
import IntroductionToStorytelling from "../pages/learning/IntroductionToStorytelling";
import WritingFundamentals from "../pages/learning/WritingFundamentals";
import TheWritingProcess from "../pages/learning/TheWritingProcess";
import StoryStructureAndElements from "../pages/learning/StoryStructureAndElements";
import BookCompositionGuide from "../pages/learning/BookCompositionGuide";
import EnglishGrammarEssentials from "../pages/learning/EnglishGrammarEssentials";
import ProfessionalWritingTips from "../pages/learning/ProfessionalWritingTips";
import LegendaryAuthorsAndWriters from "../pages/learning/LegendaryAuthorsAndWriters";

import IllustrationBoard from "../pages/writingSpace/IllustrationBoard";
import BookStudio from "../pages/writingSpace/BookStudio";
import StoryBookReader from "../pages/writingSpace/StoryBookReader";

import HowToPublish from "../pages/publishing/HowToPublish";
import PublishYourBook from "../pages/publishing/PublishYourBook";
import CopyrightGuide from "../pages/publishing/CopyrightGuide";
import BookPricingGuide from "../pages/publishing/BookPricingGuide";

import ChildrensBooks from "../pages/books/ChildrensBooks";

import TopAuthors from "../pages/authors/TopAuthors";
import StudentAuthors from "../pages/authors/StudentAuthors";

import WritingChallenges from "../pages/community/WritingChallenges";
import Events from "../pages/community/Events";
import DiscussionForum from "../pages/community/DiscussionForum";
import CategoryPage from "../pages/community/CategoryPage";

const AppRoutes = () => {
    return (
        <Routes>
            {/* About */}
            <Route path="/" element={<Home />} />
            <Route path="/mission" element={<OurMission />} />
            <Route path="/story" element={<OurStory />} />
            <Route path="/publisher" element={<OurPublisher />} />

            {/* Learning */}
            <Route path="/introduction-to-writing" element={<IntroductionToWriting />} />
            <Route path="/introduction-to-storytelling" element={<IntroductionToStorytelling />} />
            <Route path="/writing-fundamentals" element={<WritingFundamentals />} />
            <Route path="/the-writing-process" element={<TheWritingProcess />} />
            <Route path="/story-structure-and-elements" element={<StoryStructureAndElements />} />
            <Route path="/book-composition-guide" element={<BookCompositionGuide />} />
            <Route path="/english-grammar-essentials" element={<EnglishGrammarEssentials />} />
            <Route path="/professional-writing-tips" element={<ProfessionalWritingTips />} />
            <Route path="/legendary-authors-and-writers" element={<LegendaryAuthorsAndWriters />} />

            {/* Writing Space */}
            <Route path="/writer-pad" element={<YoungWritersPad />} />
            <Route path="/illustration-board" element={<IllustrationBoard />} />
            <Route path="/book-studio" element={<BookStudio />} />
            <Route path="/storybook-reader" element={<StoryBookReader />} />

            {/* Publishing */}
            <Route path="/how-to-publish" element={<HowToPublish />} />
            <Route path="/publish" element={<PublishYourBook />} />
            <Route path="/copyright-guide" element={<CopyrightGuide />} />
            <Route path="/book-pricing-guide" element={<BookPricingGuide />} />

            {/* Books */}
            <Route path="/marketplace" element={<BookMarketplace />} />
            <Route path="/new-books" element={<ChildrensBooks />} />
            <Route path="/book/:id" element={<BookDetails />} />

            {/* Authors */}
            <Route path="/authors" element={<TopAuthors />} />
            <Route path="/student-authors" element={<StudentAuthors />} />
            <Route path="/author-profiles" element={<AuthorProfile />} />
            <Route path="/author/:id" element={<AuthorProfile />} />

            {/* Community */}
            <Route path="/challenges" element={<WritingChallenges />} />
            <Route path="/events" element={<Events />} />
            <Route path="/forum" element={<DiscussionForum />} />
            <Route path="/forum/:categoryId" element={<CategoryPage />} />

            {/* Auth */}
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/account" element={<Account />} />



            <Route path="*" element={<Home />} />
        </Routes>
    );
};

export default AppRoutes;
