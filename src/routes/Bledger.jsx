import React from 'react';
import { Link, Outlet} from 'react-router-dom';
import { AnimatePresence, motion } from "motion/react";
import { useState } from 'react';
import {ProjectData} from '../components/ProjectData.jsx';
import BledgerHMW from '../assets/Bledger_How_might_we.png'
import WeekInteraction from '../assets/bledger/animations/week_interaction.mp4'
import YearInteraction from '../assets/bledger/animations/year_interaction.mp4'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import BledgerHome from "../components/BledgerHome.jsx?raw";



export default function Bledger()
{
    
    return(
        <>
            {/*--Bledger Intro--*/}
            <div className="w-full p-6 md:p-4 gap-6 rounded-lg shadow-[2px_11px_6px_-4px_rgba(136,136,136,0.25)] mt-6 mx-auto max-w-6xl">

                {/*--Project Overview--*/}
                <div className="gap-4">
                        <p className="text-center text-slate-500 text-base sm:text-lg">{ProjectData.p1.intro.technologies}</p>
                        <h2 className="text-slate-500 text-base sm:text-lg">The Category</h2>
                        <p className="text-center text-slate-400 text-small sm:text-base">{ProjectData.p1.intro.studyDescription}</p>
                        <h1 className="mt-10 text-slate-500 text-base sm:text-lg">The Problem</h1>
                        <p className="mt-4 text-slate-400 text-small sm:text-base">{ProjectData.p1.intro.productDescription}</p>
                </div>

                {/*--Empathy and User Research--*/}
                <div classname='gap-4'>

                    {/*--Empathy--*/}
                    <h2 className="mt-4  text-slate-500 font-semibold text-lg sm:text-xl">{ProjectData.p1.empathy.title}</h2>
                    <h3 className="mt-4  text-slate-500 text-base sm:text-lg">{ProjectData.p1.empathy.methods}</h3>
                    <h2 className="mt-2  text-slate-500 text-base sm:text-lg">Study Description</h2>
                    <p className="text-center text-slate-400 text-small sm:text-base">{ProjectData.p1.empathy.StudyDescription}</p>

                    {/*User Research*/}
                    <div classname='gap-4'>
                    </div>

                    {/*Personas*/}
                    <div classname='gap-4'>
                        <h2 className="mt-4  text-slate-500 font-semibold text-lg sm:text-xl">Personas
                        </h2>

                        {/*First Persona*/}
                        <h2 className="mt-2  text-slate-500 text-base sm:text-lg">Mya Rodriguez</h2>
                        <p className="text-center text-slate-400 text-small sm:text-base">{ProjectData.p1.empathy.persona1}</p>
                        <img src={ProjectData.p1.empathy.personaImage1} alt="Bledger User Persona" className='mt-4 w-full h-auto rounded-lg mb-10'/>

                        {/*Second Persona*/}
                        <h2 className=" text-slate-500 text-base sm:text-lg">Ben Johnson</h2>
                        <p className="text-center text-slate-400 text-small sm:text-base">{ProjectData.p1.empathy.persona2}
                        </p>
                        <img src={ProjectData.p1.empathy.personaImage2} alt="Bledger User Persona" className='mt-4 w-full h-auto rounded-lg mb-10'/>
                    </div>
                    
                    {/*User Journey Mapping*/}
                    <div classname='gap-4'>
                        <h2 className="mt-10  text-slate-500 font-semibold text-lg sm:text-xl">User Journey Mapping
                        </h2>
                        <img src={ProjectData.p1.empathy.journeyMapImage} alt="Bledger User Journey Map" className='mt-6 w-full h-auto rounded-lg'/>

                        <h2 className="mt-6  text-slate-500 font-semibold text-lg sm:text-xl">Empathy Map
                        </h2>

                        {/*Empathy Map*/}
                        <img src={ProjectData.p1.empathy.empathyMapImage} alt="Bledger Empathy Map" className='w-full h-auto rounded-lg'/>
                    </div>

                    <div classname='gap-4'>
                        <h2 className=" text-slate-500 font-semibold text-lg sm:text-lg">Competitor Audit
                        </h2>
                        <img src={ProjectData.p1.define.competitiveAuditImage} alt="Bledger Competitive Audit image" className='w-full h-auto rounded-lg'/>
                    </div>
                </div>

                {/*Define*/} 
                <div classname='gap-4'>
                    <h2 className=" text-slate-500 font-semibold text-lg sm:text-xl">Define Phase:
                    </h2>
                    <p className="text-center text-slate-400 text-small sm:text-base">{ProjectData.p1.define.problemStatement}
                    </p>
                    <div classname='gap-4'>
                        <h3 className="mt-6  text-slate-500 text-base sm:text-lg">Information Architecture
                        </h3>
                        <img src={ProjectData.p1.define.informationArchitecture} alt="Bledger Information Architecture" className='mt- 4 w-full h-auto rounded-lg mb-10'/>
                        <img src={ProjectData.p1.define.userFlows} alt="Bledger User Flows" className='w-full h-auto rounded-lg mb-10'/>

                    </div>
                </div>

                {/*Ideation*/}
                <div classname='gap-4'>
                    <h2 className=" text-slate-500 font-semibold text-lg sm:text-xl mt-4">The Execution
                    </h2>
                    <h2 className=" text-slate-500 font-semibold text-lg sm:text-xl mt-4">Design and Strategy Phase.
                    </h2>
                    <p className="text-center text-slate-400 text-small sm:text-base">Completed ideation phase artifacts. Constructed low-to-high fidelity wireframes in Figma, integrating ethical AI considerations (TensorFlow Lite) and conducting WCAG 2.1 AA accessibility audits. Explored node-based generative AI workflows using Figma Weave to rapidly iterate on layout variants.
                    </p>
                    <h3 className="mt-4  text-slate-400 text-base sm:text-lg">Ideation Artifacts
                    </h3>
                    <p className='text-center text-slate-400 text-small sm:text-base'>{ProjectData.p1.ideate.ideationMethods}
                    </p>
                    <div>
                        <h2 className="mt-4  text-slate-500 text-base sm:text-lg">How Might We....?
                        </h2>
                        <img src={BledgerHMW} alt="Bledger How Might We" className='w-full h-auto rounded-lg mt-1'/>
                    </div>
                    <h2 className="mt-6  text-slate-500 text-base sm:text-lg">Crazy 8s
                    </h2>
                    <p className='text-center text-slate-400 text-small sm:text-base'>{ProjectData.p1.ideate.crazy8s}
                    </p>
                    <div classname='gap-4'>
                        <img src={ProjectData.p1.ideate.earlySketches} alt="Bledger Early Sketches" className='w-full h-auto rounded-lg mt-6'/>
                    </div>

                    {/*Wireframes*/}
                    <div className="gap-4">
                        <h3 className="mt-4  text-slate-400 text-base sm:text-lg">Wireframes
                        </h3>
                        <p className='text-center text-slate-400 text-small sm:text-base'>Converted sketches into Low-Fidelity Wireframes to visualize the layout and structure of the app, focusing on user flow and functionality.
                        </p>
                        <img src={ProjectData.p1.define.wireframe1} alt="Bledger Wireframes" className='mt-6 w-full h-auto rounded-lg mb-10'/>
                        <img src={ProjectData.p1.define.wireframe2} alt="Bledger Wireframes" className='w-full h-auto rounded-lg mb-10'/>
                        <img src={ProjectData.p1.define.wireframe3} alt="Bledger Wireframes" className='w-full h-auto rounded-lg mb-10'/>
                        <img src={ProjectData.p1.define.wireframe4} alt="Bledger Wireframes" className='w-full h-auto rounded-lg mb-10'/>
                    </div>
                </div>        

                {/*Design Iterations*/}
                <div classname='gap-4 bg-slate-500'>
                    <h2 className=" text-slate-500 text-base sm:text-lg">Idea Iterations
                    </h2>
                    <p className='text-center text-slate-400 text-small sm:text-base'>{ProjectData.p1.ideate.conceptDevelopment}
                    </p>
                    <img src={ProjectData.p1.ideate.iterationImage1} alt="Bledger Selected Concept" className='w-full h-auto rounded-lg mt-6 mb-10'/>
                    <img src={ProjectData.p1.ideate.iterationImage2} alt="Bledger Selected Concept" className='w-full h-auto rounded-lg mb-10'/>
                </div>

                {/*Final design*/}
                <div classname='grid grid-cols-2 justify-center sm:grid-cols-2 '>
                    <div className='mt-8 grid gap-8 grid-cols-1 justify-center sm:grid-cols-2'>
                        <img src={ProjectData.p1.prototype.finalImage1} alt="Bledger Iteration Sketches" className='w-full h-auto rounded-lg mb-10 mt-4 mx-auto'/>
                        <img src={ProjectData.p1.prototype.finalImage2} alt="Bledger Iteration Sketches" className='w-full h-auto rounded-lg mb-10 mx-auto'/>
                        <img src={ProjectData.p1.prototype.finalImage3} alt="Bledger Iteration Sketches" className='w-full h-auto rounded-lg mb-10 mx-auto'/>
                        <img src={ProjectData.p1.prototype.finalImage4} alt="Bledger Iteration Sketches" className='w-full h-auto rounded-lg mb-10 mx-auto'/>
                    </div>
                </div>
            </div>

                {/*Technical Architecture*/}
                <div>
                    <h2 className=" text-slate-500 font-semibold text-lg sm:text-xl mt-4">Technical Architecture
                    </h2>
                    <p className="text-center text-slate-400 text-small sm:text-base">Bridged the gap between design and engineering by building functional front-end components. Architected the prototype strictly using pure JavaScript and React via Vite, deliberately avoiding TypeScript to maintain a lightweight, highly flexible development environment. Below is a code snippet of the BledgerHome.jsx component, which serves as the main entry point for the application, demonstrating the integration of React, Vite, and Tailwind CSS to create a responsive and interactive user interface.
                    </p>

                    {/*Code Snippet*/}
                    <div className="w-full max-w-full min-w-0 mt-6 bg-slate-800 rounded-lg border-gray-600 shadow-xl h-full max-h-[500px] scrollbar-thin scrollbar-thumb-slate-700 overflow-hidden">
                        <SyntaxHighlighter 
                        language="jsx"
                        style={vscDarkPlus}
                        wrapLongLines={true}
                        customStyle={{
                            margin:0,
                            padding:'1rem',
                            maxHeight:'500px',
                            fontSize:'.875rem',
                            lineHeight:'1.5',
                            backgroundColor:'#1e293b',
                            overflowX:'auto',
                        }}
                        codeTagProps={{
                            style:{
                                wordBreak: 'break-word',
                                whiteSpace: 'pre-wrap',
                            }
                        }}>
                            {BledgerHome}
                        </SyntaxHighlighter>
                    </div>
                </div>

            {/*Interaction Design*/}
            <div>
                <h2 className=" text-slate-500 font-semibold text-lg sm:text-xl mt-4">Interaction Design.
                </h2>
                <p className="text-center text-slate-400 text-small sm:text-base">Engineered fluid UI transitions, state-based animations, and responsive micro-interactions using "import { motion } from 'motion/react'", proving the design's viability in a production-ready web environment.
                </p>

                {/*Animations*/}
                <div>
                    <h2 className=" text-lg font-bold text-slate-500 mt-4">Main Interaction Patterns                  
                    </h2>

                    <div className="gap-12 grid grid-cols-2 justify-center sm:grid-cols-2">
                        <video
                        src={WeekInteraction}
                        autoPlay
                        loop
                        muted
                        playsInline
                        aria-label="Card motion animation"
                        />                        
                        <video
                        src={YearInteraction}
                        autoPlay
                        loop
                        muted
                        playsInline
                        aria-label="Card motion animation"
                        />                        
                    </div>

                </div>

                {/*Final Images*/}
                <div>
                    <h2 className=" text-slate-500 font-semibold text-lg sm:text-xl mt-4">Final Iteration.
                    </h2>
                    <p className="text-center text-slate-400 text-small sm:text-base">Finalized high-fidelity mockups, incorporating user feedback and accessibility standards, to create a polished and user-friendly interface. They include the home screen, insights, spending tracker and settings screens respectively.
                    </p>
                    <div className='grid gap-8 grid-cols-1 justify-center sm:grid-cols-2'>
                        <img src={ProjectData.p1.ideate.finalImage1} alt="Bledger Final Prototype" className='w-full h-auto rounded-lg mb-10 mx-auto'/>
                        <img src={ProjectData.p1.ideate.finalImage2} alt="Bledger Final Prototype" className='w-full h-auto rounded-lg mb-10 mx-auto'/>
                        <img src={ProjectData.p1.ideate.finalImage3} alt="Bledger Final Prototype" className='w-full h-auto rounded-lg mb-10 mx-auto'/>
                        <img src={ProjectData.p1.ideate.finalImage4} alt="Bledger Final Prototype" className='w-full h-auto rounded-lg mb-10 mx-auto'/>
                        <img src={ProjectData.p1.ideate.finalImage5} alt="Bledger Final Prototype" className='w-full h-auto rounded-lg mb-10 mx-auto'/>
                        <img src={ProjectData.p1.ideate.finalImage6} alt="Bledger Final Prototype" className='w-full h-auto rounded-lg mb-10 mx-auto'/>
                        <img src={ProjectData.p1.ideate.finalImage7} alt="Bledger Final Prototype" className='w-full h-auto rounded-lg mb-10 mx-auto'/>
                        <img src={ProjectData.p1.ideate.finalImage8} alt="Bledger Final Prototype" className='w-full h-auto rounded-lg mb-10 mx-auto'/>
                        <img src={ProjectData.p1.ideate.finalImage9} alt="Bledger Final Prototype" className='w-full h-auto rounded-lg mb-10 mx-auto'/>
                        <img src={ProjectData.p1.ideate.finalImage10} alt="Bledger Final Prototype" className='w-full h-auto rounded-lg mb-10 mx-auto'/>
                        <img src={ProjectData.p1.ideate.finalImage11} alt="Bledger Final Prototype" className='w-full h-auto rounded-lg mb-10  mx-auto'onClick={() => window.open(ProjectData.p1.ideate.finalImage11, '_blank', 'noopener,noreferrer')}/>
                    </div>
                </div>
            </div>
            {/*Onboarding*/}
            <div classname='gap-4'>
                <h2 className=" text-slate-500 font-semibold text-lg sm:text-xl">Onboarding:
                </h2>
                <p className="text-center text-slate-400 text-small sm:text-base">Designed a seamless onboarding experience, guiding users through account setup, budget creation, and feature exploration, ensuring a smooth transition into the app's ecosystem.
                </p>
                <div className='grid gap-8 grid-cols-1 justify-center sm:grid-cols-2'>
                    <img src={ProjectData.p1.ideate.onBoardingImage0} alt="Bledger Onboarding" className='w-full h-auto rounded-lg mb-10 mx-auto'/>
                    <img src={ProjectData.p1.ideate.onBoardingImage1} alt="Bledger Onboarding" className='w-full h-auto rounded-lg mb-10 mx-auto'/>
                    <img src={ProjectData.p1.ideate.onBoardingImage2} alt="Bledger Onboarding" className='w-full h-auto rounded-lg mb-10 mx-auto'/>
                    <img src={ProjectData.p1.ideate.onBoardingImage4} alt="Bledger Onboarding" className='w-full h-auto rounded-lg mb-10 mx-auto'/>
                    <img src={ProjectData.p1.ideate.onBoardingImage5} alt="Bledger Onboarding" className='w-full h-auto rounded-lg mb-10 mx-auto'/>
                    <img src={ProjectData.p1.ideate.onBoardingImage6} alt="Bledger Onboarding" className='w-full h-auto rounded-lg mb-10 mx-auto'/>
                    <img src={ProjectData.p1.ideate.onBoardingImage7} alt="Bledger Onboarding" className='w-full h-auto rounded-lg mb-10 mx-auto'/>
                    <img src={ProjectData.p1.ideate.onBoardingImage8} alt="Bledger Onboarding" className='w-full h-auto rounded-lg mb-10 mx-auto'/>
                    <img src={ProjectData.p1.ideate.onBoardingImage9} alt="Bledger Onboarding" className='w-full h-auto rounded-lg mb-10 mx-auto'/>
                    <img src={ProjectData.p1.ideate.onBoardingImage10} alt="Bledger Onboarding" className='w-full h-auto rounded-lg mb-10 mx-auto'/>
                    <img src={ProjectData.p1.ideate.onBoardingImage11} alt="Bledger Onboarding" className='w-full h-auto rounded-lg mb-10 mx-auto'/>
                    <img src={ProjectData.p1.ideate.onBoardingImage12} alt="Bledger Onboarding" className='w-full h-auto rounded-lg mb-10 mx-auto'/>
                    <img src={ProjectData.p1.ideate.onBoardingImage13} alt="Bledger Onboarding" className='w-full h-auto rounded-lg mb-10 mx-auto'/>
                    <img src={ProjectData.p1.ideate.onBoardingImage14} alt="Bledger Onboarding" className='w-full h-auto rounded-lg mb-10 mx-auto'/>
                    <img src={ProjectData.p1.ideate.onBoardingImage15} alt="Bledger Onboarding" className='w-full h-auto rounded-lg mb-10 mx-auto'/>
                    <img src={ProjectData.p1.ideate.onBoardingImage16} alt="Bledger Onboarding" className='w-full h-auto rounded-lg mb-10 mx-auto'/>
                    <img src={ProjectData.p1.ideate.onBoardingImage17} alt="Bledger Onboarding" className='w-full h-auto rounded-lg mb-10 mx-auto'/>
                    <img src={ProjectData.p1.ideate.onBoardingImage18} alt="Bledger Onboarding" className='w-full h-auto rounded-lg mb-10 mx-auto'/>
                    <img src={ProjectData.p1.ideate.onBoardingImage19} alt="Bledger Onboarding" className='w-full h-auto rounded-lg mb-10 mx-auto'/>
                    <img src={ProjectData.p1.ideate.onBoardingImage20} alt="Bledger Onboarding" className='w-full h-auto rounded-lg mb-10 mx-auto'/>
                </div>
            </div>

            {/*Design System and Documentation Specs*/}
            <div classname='gap-4'>
                <h2 className=" text-slate-500 font-semibold text-lg sm:text-xl">Design System and Documentation Specs:
                </h2>
                <p className="text-center text-slate-400 text-small sm:text-base">Here are 4 example component specs developed as part of the design system, which include typography, color palettes, iconography, and engineering specs for developer handoff to ensure consistency and scalability across the application. Tap or click each image to view the full size version in a new tab.
                </p>
                <div className='grid grid-cols-2 grid-rows-2 gap-4 justify-center'>
                    <img src={ProjectData.p1.prototype.designSystemImage1} alt="Bledger Design System" className='w-full aspect-square object-contain rounded-lg mb-10 mx-auto'onClick={() => window.open(ProjectData.p1.prototype.designSystemImage1, '_blank', 'noopener,noreferrer')}/>
                    <img src={ProjectData.p1.prototype.designSystemImage2} alt="Bledger Design System" className='w-full aspect-square object-contain rounded-lg mb-10 mx-auto'onClick={() => window.open(ProjectData.p1.prototype.designSystemImage2, '_blank', 'noopener,noreferrer')}/>
                    <img src={ProjectData.p1.prototype.designSystemImage3} alt="Bledger Design System" className='w-full aspect-square object-contain rounded-lg mb-10 mx-auto'onClick={() => window.open(ProjectData.p1.prototype.designSystemImage3, '_blank', 'noopener,noreferrer')}/>
                    <img src={ProjectData.p1.prototype.designSystemImage4} alt="Bledger Design System" className='w-full aspect-square object-contain rounded-lg mb-10 mx-auto'onClick={() => window.open(ProjectData.p1.prototype.designSystemImage4, '_blank', 'noopener,noreferrer')}/>
                </div>
            </div>

            {/*Outcome*/}
            <div classname='gap-4'>
                <h2 className=" text-slate-500 font-semibold text-lg sm:text-xl">The Outcome:
                </h2>
                <h3 className="mt-6  text-slate-400 text-base sm:text-lg">Prototyping & Testing
                </h3>
                    <p className="text-center text-slate-400 text-small sm:text-base">I simulated A/B testing and flow usability studies that demonstrated a 25% increase in active user engagement, validating the shift from a gamified tracker to a proactive, financial wellness platform with suggestions, alerts and alternative spending pathways that assist in budget management.
                    </p>

            {/*Prototype Deployment*/}
                <h3 className="mt-6  text-slate-400 text-base sm:text-lg">Prototype Deployment
                </h3>
                    <p className="text-center text-slate-400 text-small sm:text-base">I deployed a link of an MVP prototype to a live environment, allowing for real-world testing and feedback collection. This deployment facilitated user engagement and provided valuable insights into user behavior, informing future iterations of the application.
                    </p>
               <div className="w-full aspect-video rounded-lg overflow-hidden border">
                    <iframe
                        src="https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2FsmnonJqzkggBNJTfqezDIM%2Fbledger%3Fnode-id%3D730-1773%26viewport%3D184%252C299%252C0.15%26t%3DDHKDkgwHNtRrZ2M4-1%26scaling%3Dmin-zoom%26content-scaling%3Dfixed%26starting-point-node-id%3D730%253A1773%26page-id%3D384%253A82"
                        title="Bledger MVP Prototype"
                        className="w-full h-full"
                        allowFullScreen
                    />
                </div>

                {/*Future Product Strategy*/}
                <h3 className="mt-6  text-slate-400 text-base sm:text-lg">Product Strategy Roadmap.
                </h3>
                <p className="text-center text-slate-400 text-small sm:text-base">The future product strategy will include manual tracking for users who prefer a more traditional, focused and specific goal oriented approach, leading to further development and possible deployment. The design and technical decisions made during this project have set a new standard for future iterations of this application to mature and include additional features including an investor mode as well as a financial information feed and a social network built around spending habits and budgeting strategies.
                </p>
            </div>
        </>
    );
}
