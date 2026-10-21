import React, { useState, useEffect, useContext, createContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { database } from '../firebase';
import { ref, push } from 'firebase/database';

const USE_OPTIONS = [
    'Actively use it for farm decisions',
    'Have tried it but do not use it regularly',
    'Have received training or a demonstration but have not used it',
    'Aware of AgroVAP but have not tried it',
];
const FEATURES = [
    'Crop growth tracking',
    'Irrigation planning',
    'Spray planning',
    'Crop disease/stress risk forecasting',
    'Satellite imagery, NDVI, or land surface temperature',
    'Weather and soil information',
];
const KNOWLEDGE = ['No change', 'Slight improvement', 'Moderate improvement', 'Substantial improvement'];
const DECISIONS = [
    'No change yet',
    'Improved timing of scouting or field operations',
    'Enabled more targeted scouting',
    'Improved irrigation, spraying, fertilization, or harvest decisions',
];
const TIME_ROWS = [
    ['timeInfo', 'Gathering information from multiple sources'],
    ['timeScouting', 'Field scouting and identifying areas needing attention'],
    ['timePlanning', 'Planning or scheduling field operations'],
    ['timeOther', 'Other'],
];
const COST_OPTIONS = ['No measurable reduction yet', 'Yes', 'Unsure'];
const OUTCOME_OPTIONS = [
    'No measurable benefit yet',
    'Yes, through improved yield or crop quality',
    'Yes, through reduced crop losses or avoided unnecessary operations',
    'Unsure',
];
const ATTRIBUTION = [
    'None',
    'A small contribution (1–25%)',
    'A moderate contribution (26–50%)',
    'A substantial contribution (51–75%)',
    'Most or all of the benefit (76–100%)',
    'Unable to estimate',
];
const GREATEST = [
    'Increased knowledge and confidence in digital agriculture',
    'Time saved gathering information or scouting',
    'Better-timed management decisions',
    'Reduced input or operating costs',
    'Improved yield, quality, or avoided losses',
    'No measurable benefit yet',
];

const Ctx = createContext(null);

const Q = ({ n, title, required, error, children }) => {
    const { s } = useContext(Ctx);
    return (
        <div style={s.card} className={error ? 'error-field' : undefined}>
            <label style={s.label}>{n}. {title}{required && <span style={{ color: '#d32f2f', marginLeft: '4px' }}>*</span>}</label>
            {children}
            {error && <div style={s.error}>{error}</div>}
        </div>
    );
};
const Radios = ({ name, options }) => {
    const { s, a, set } = useContext(Ctx);
    return options.map(o => (
        <label key={o} style={s.option}>
            <input type="radio" name={name} checked={a[name] === o} onChange={() => set(name, o)} /> {o}
        </label>
    ));
};
const Other = ({ name, placeholder = 'Other (please specify)' }) => {
    const { s, a, set } = useContext(Ctx);
    return <input style={s.input} placeholder={placeholder} value={a[name] || ''} onChange={e => set(name, e.target.value)} />;
};
const Num = ({ name, placeholder, style }) => {
    const { s, a, set } = useContext(Ctx);
    return <input type="number" min="0" style={style || s.small} placeholder={placeholder} value={a[name] || ''} onChange={e => set(name, e.target.value)} />;
};

const SurveyForm = () => {
    const navigate = useNavigate();
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 480);
    const [a, setA] = useState({ features: [] });
    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        const onResize = () => setIsMobile(window.innerWidth <= 480);
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, []);

    const colors = {
        primary: '#1976d2',
        background: '#f5f9ff',
        text: '#37474f',
        border: '#e3f2fd',
    };

    const s = {
        container: { position: 'fixed', inset: 0, backgroundColor: colors.background, overflowY: 'auto', padding: isMobile ? '10px' : '20px', colorScheme: 'light' },
        wrapper: { maxWidth: '800px', margin: '0 auto', backgroundColor: 'white', borderRadius: isMobile ? '8px' : '12px', boxShadow: '0 4px 15px rgba(25, 118, 210, 0.1)', padding: isMobile ? '15px' : '40px' },
        logo: { width: isMobile ? '200px' : '280px', height: 'auto', display: 'block', margin: '0 auto 20px' },
        title: { fontSize: isMobile ? '24px' : '28px', color: colors.primary, textAlign: 'center', fontWeight: '600', margin: '0 0 16px' },
        intro: { fontSize: isMobile ? '15px' : '16px', color: colors.text, textAlign: 'center', lineHeight: '1.5', marginBottom: '32px' },
        sectionTitle: { fontSize: isMobile ? '19px' : '22px', color: colors.primary, fontWeight: '600', margin: '36px 0 16px', paddingBottom: '8px', borderBottom: `2px solid ${colors.border}` },
        card: { marginBottom: '24px', border: `1px solid ${colors.border}`, borderRadius: '12px', padding: isMobile ? '16px' : '22px' },
        label: { display: 'block', fontSize: isMobile ? '16px' : '18px', fontWeight: '500', color: colors.text, marginBottom: '12px' },
        sub: { fontSize: '15px', color: colors.text, margin: '14px 0 6px' },
        option: { accentColor: colors.primary, display: 'flex', alignItems: 'center', gap: '10px', padding: '9px 0', fontSize: isMobile ? '15px' : '16px', color: colors.text, cursor: 'pointer' },
        input: { width: '100%', backgroundColor: '#fff', padding: '11px 14px', border: `2px solid ${colors.border}`, borderRadius: '8px', fontSize: isMobile ? '15px' : '16px', color: colors.text, boxSizing: 'border-box', marginBottom: '8px' },
        textarea: { width: '100%', backgroundColor: '#fff', minHeight: '110px', padding: '14px', border: `2px solid ${colors.border}`, borderRadius: '8px', fontSize: isMobile ? '15px' : '16px', color: colors.text, boxSizing: 'border-box', resize: 'vertical' },
        row: { display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '8px' },
        rowLabel: { flex: '1 1 260px', fontSize: '15px', color: colors.text },
        small: { width: '110px', backgroundColor: '#fff', color: colors.text, padding: '9px 12px', border: `2px solid ${colors.border}`, borderRadius: '8px', fontSize: '15px', boxSizing: 'border-box' },
        error: { color: '#d32f2f', fontSize: '14px', marginTop: '4px' },
        button: { display: 'block', margin: '28px auto 0', padding: '12px 36px', backgroundColor: colors.primary, color: 'white', border: 'none', borderRadius: '6px', fontSize: isMobile ? '16px' : '18px', fontWeight: '500', cursor: 'pointer' },
    };

    const set = (name, value) => {
        setA(prev => ({ ...prev, [name]: value }));
        setErrors(prev => ({ ...prev, [name]: '' }));
    };
    const toggle = (name, value) => {
        const cur = a[name] || [];
        set(name, cur.includes(value) ? cur.filter(v => v !== value) : [...cur, value]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newErrors = {};
        if (!a.usage) newErrors.usage = 'Please select one option';
        if (!a.greatest) newErrors.greatest = 'Please select one option';
        setErrors(newErrors);
        if (Object.keys(newErrors).length) {
            document.querySelector('.error-field')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            return;
        }
        try {
            await push(ref(database, 'impact-survey'), { ...a, timestamp: new Date().toISOString() });
            setSubmitted(true);
            setTimeout(() => navigate('/'), 2500);
        } catch (err) {
            console.error('Error submitting survey:', err);
            setErrors({ submit: 'Could not submit. Please try again.' });
        }
    };

    if (submitted) {
        return (
            <div style={s.container}>
                <div style={s.wrapper}>
                    <div style={{ textAlign: 'center', padding: isMobile ? '20px' : '40px' }}>
                        <h2 style={{ ...s.title, marginBottom: '20px' }}>Thank you for completing the survey!</h2>
                        <p style={{ fontSize: '18px', color: colors.text }}>Your response has been recorded.</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <Ctx.Provider value={{ s, a, set }}>
        <div style={s.container}>
            <div style={s.wrapper}>
                <img src={`${import.meta.env.BASE_URL}final.png`} alt="AgroVAP Logo" style={s.logo} />
                <h1 style={s.title}>AgroVAP Impact Survey</h1>
                <p style={s.intro}>
                    This survey (about 2-3 minutes) evaluates AgroVAP’s contribution to grower knowledge, farm management
                    efficiency, and economic outcomes in Virginia. Responses will help quantify Extension impacts and improve
                    the platform. Please report estimates where exact records are unavailable.
                </p>
                <form onSubmit={handleSubmit} noValidate>
                    <h2 style={s.sectionTitle}>Section 1. Farm and AgroVAP use</h2>

                    <Q n={1} title="Where is your farm located?">
                        <input style={s.input} placeholder="County/city" value={a.location || ''} onChange={e => set('location', e.target.value)} />
                        <input style={s.input} placeholder="Primary crops" value={a.crops || ''} onChange={e => set('crops', e.target.value)} />
                        <Num name="acres" placeholder="Approximate acres managed" style={s.input} />
                    </Q>

                    <Q n={2} title="How do you currently use AgroVAP?" required error={errors.usage}>
                        <Radios name="usage" options={USE_OPTIONS} />
                    </Q>

                    <Q n={3} title="Which AgroVAP features have you used? (Select all that apply.)">
                        {FEATURES.map(f => (
                            <label key={f} style={s.option}>
                                <input type="checkbox" checked={a.features.includes(f)} onChange={() => toggle('features', f)} /> {f}
                            </label>
                        ))}
                        <Other name="featuresOther" placeholder="Other: ____" />
                    </Q>

                    <h2 style={s.sectionTitle}>Section 2. Knowledge and management improvements</h2>

                    <Q n={4} title="How has AgroVAP affected your understanding of digital agriculture and data-driven farm decisions?">
                        <Radios name="knowledge" options={KNOWLEDGE} />
                    </Q>

                    <Q n={5} title="Has AgroVAP changed how you make farm management decisions?">
                        <Radios name="decisions" options={DECISIONS} />
                        <Other name="decisionsOther" placeholder="Other: ____" />
                    </Q>

                    <h2 style={s.sectionTitle}>Section 3. Time and economic benefits</h2>

                    <Q n={6} title="Compared with your previous practices, how much time does AgroVAP save you?">
                        {TIME_ROWS.map(([key, label]) => (
                            <div key={key} style={s.row}>
                                <span style={s.rowLabel}>{label}</span>
                                <Num name={key} placeholder="hours/week" />
                            </div>
                        ))}
                        <div style={s.row}>
                            <span style={s.rowLabel}>Number of weeks per growing season when these savings occur</span>
                            <Num name="timeWeeks" placeholder="weeks" />
                        </div>
                    </Q>

                    <Q n={7} title="Have you reduced any farm input use or operating costs because of AgroVAP-informed decisions?">
                        <Radios name="costReduction" options={COST_OPTIONS} />
                        {a.costReduction === 'Yes' && (
                            <>
                                <p style={s.sub}>Estimate the annual savings ($):</p>
                                {[['savingsFuel', 'Fuel, labor, or machinery'],
                                  ['savingsInputs', 'Fertilizer, crop protection, or irrigation'],
                                  ['savingsOther', 'Other costs']].map(([key, label]) => (
                                    <div key={key} style={s.row}>
                                        <span style={s.rowLabel}>{label}</span>
                                        <Num name={key} placeholder="$" />
                                    </div>
                                ))}
                            </>
                        )}
                    </Q>

                    <Q n={8} title="Have AgroVAP-informed decisions improved crop outcomes or helped avoid potential losses?">
                        <Radios name="outcomes" options={OUTCOME_OPTIONS} />
                        {a.outcomes?.startsWith('Yes') && (
                            <>
                                <p style={s.sub}>Please estimate:</p>
                                <div style={s.row}><span style={s.rowLabel}>Affected acreage</span><Num name="outcomeAcres" placeholder="acres" /></div>
                                <div style={s.row}><span style={s.rowLabel}>Estimated annual economic benefit</span><Num name="outcomeBenefit" placeholder="$" /></div>
                                <input style={s.input} placeholder="Basis for estimate" value={a.outcomeBasis || ''} onChange={e => set('outcomeBasis', e.target.value)} />
                            </>
                        )}
                    </Q>

                    <Q n={9} title="How much of the reported benefit do you attribute specifically to AgroVAP?">
                        <Radios name="attribution" options={ATTRIBUTION} />
                    </Q>

                    <h2 style={s.sectionTitle}>Section 4. Overall impact</h2>

                    <Q n={10} title="Overall, what has been AgroVAP’s greatest benefit to your operation? (Select one.)" required error={errors.greatest}>
                        <Radios name="greatest" options={GREATEST} />
                        <Other name="greatestOther" placeholder="Other: ____" />
                    </Q>

                    <div style={s.card}>
                        <label style={s.label}>Optional comments or examples</label>
                        <textarea style={s.textarea} value={a.comments || ''} onChange={e => set('comments', e.target.value)} />
                    </div>

                    {errors.submit && <div style={{ ...s.error, textAlign: 'center' }}>{errors.submit}</div>}
                    <button type="submit" style={s.button}>Submit Survey</button>
                </form>
            </div>
        </div>
        </Ctx.Provider>
    );
};

export default SurveyForm;
