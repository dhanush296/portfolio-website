import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, FileText, ArrowRight, BrainCircuit } from 'lucide-react';

const Research = () => {
  return (
    <section id="research" className="py-24 px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 flex flex-col items-center text-center"
        >
          <span className="text-secondary font-mono mb-4 text-sm tracking-widest uppercase flex items-center gap-2">
            <BrainCircuit size={16} /> Academic Focus
          </span>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">Research</span> Work
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative group mx-auto max-w-5xl"
        >
          {/* Animated Background Border */}
          <div className="absolute -inset-1 bg-gradient-to-r from-primary via-secondary to-accent rounded-3xl blur-md opacity-30 group-hover:opacity-60 transition duration-1000 group-hover:duration-200 animate-aurora"></div>
          
          <div className="relative bg-surface2/80 backdrop-blur-2xl border border-white/10 p-8 md:p-12 rounded-3xl flex flex-col md:flex-row gap-12 items-start overflow-hidden">
            {/* Overlay Grid Pattern */}
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] opacity-50 z-0 pointer-events-none"></div>
            
            <div className="hidden md:flex flex-col items-center shrink-0 z-10 relative">
              <div className="p-5 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 text-white border border-white/10 shadow-[0_0_30px_rgba(59,130,246,0.2)] mb-6">
                <BookOpen size={48} />
              </div>
              <div className="h-full w-px bg-gradient-to-b from-primary/50 to-transparent"></div>
            </div>

            <div className="flex-1 z-10 relative">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-xs mb-6 uppercase tracking-widest">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                Published Study
              </div>
              
              <h3 className="text-3xl md:text-4xl font-bold text-slate-100 mb-6 leading-tight tracking-tight">
                Convolutional Neural Networks for Early-Stage Alzheimer's Disease Detection
              </h3>
              
              <p className="text-slate-300 text-sm leading-relaxed mb-8 font-light text-justify">
                Abstract— Alzheimer Disease (AD) is one of the progressive neurodegenerative diseases that mainly impair memory and cognitive ability among the elderly in the population. Diagnosing the diseases at the earliest and most accurate stage is essential to slow down the process of their development and save the life of a patient. Structural Magnetic Resonance Imaging (MRI) can be easily used to examine patterns of brain atrophy in relation to Alzheimer disease, but manual analysis is time consuming and relies on clinical experience. This study presents a Convolutional Neural Network (CNN)-based approach for automated early-stage Alzheimer’s disease classification using structural MRI data. The suggested model does a multi-classification between the normal Control (NC), Mild Cognitive Impairment (MCI), and Alzheimer Disease (AD). The architecture consists of preprocessing of images, hierarchical features extraction by using the convolutional layers, and the classification by using fully connected layers with the Softmax activation function. Categorical cross-entropy and Adam optimizer are used to train the model and minimize loss respectively. Accuracy, precision, recall, F1-score, ROC-AUC and the use of a confusion matrix is used to determine its performance evaluation. The experimental findings indicate that the proposed CNN model is highly classified and balanced in all the classes, and therefore can be useful when it comes to assisting clinical decision making in the initial diagnosis of the Alzheimer disease.
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                <div className="bg-background/50 border border-white/5 p-4 rounded-xl backdrop-blur-sm flex flex-col justify-center">
                  <span className="text-xs text-slate-500 font-mono uppercase mb-1">Architecture</span>
                  <span className="text-sm text-slate-200 font-semibold tracking-wide">CNN</span>
                </div>
                <div className="bg-background/50 border border-white/5 p-4 rounded-xl backdrop-blur-sm flex flex-col justify-center">
                  <span className="text-xs text-slate-500 font-mono uppercase mb-1">Domain</span>
                  <span className="text-sm text-slate-200 font-semibold tracking-wide">HealthTech AI</span>
                </div>
                <div className="bg-background/50 border border-white/5 p-4 rounded-xl backdrop-blur-sm flex flex-col justify-center">
                  <span className="text-xs text-slate-500 font-mono uppercase mb-1">Dataset</span>
                  <span className="text-sm text-slate-200 font-semibold tracking-wide">MRI Scans</span>
                </div>
                <div className="bg-primary/10 border border-primary/30 p-4 rounded-xl backdrop-blur-sm flex flex-col justify-center relative overflow-hidden group-hover:bg-primary/20 transition-colors">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-primary/30 blur-2xl rounded-full"></div>
                  <span className="text-xs text-primary font-mono uppercase mb-1 relative z-10">Accuracy</span>
                  <span className="text-2xl text-white font-black relative z-10">~92%</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-10">
                {['Precision', 'Recall', 'F1-score', 'ROC-AUC'].map((metric) => (
                  <span key={metric} className="px-4 py-2 text-xs font-mono bg-surface border border-white/5 text-slate-400 rounded-lg">
                    {metric}
                  </span>
                ))}
              </div>

              <div className="inline-flex items-center justify-center px-6 py-3 text-sm font-bold text-slate-300 bg-white/5 border border-white/10 rounded-xl">
                <FileText size={18} className="mr-3 text-primary" />
                Full Research Paper
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Research;
