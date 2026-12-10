import React from 'react';

const PeanutContent = ({ isMobile, colors, styles }) => {
    return (
        <div style={{
            backgroundColor: colors.background,
            borderRadius: '8px',
            padding: '20px',
            marginBottom: '30px',
            display: 'block'
        }}>
            <h3 style={{
                fontSize: isMobile ? '18px' : '20px',
                color: colors.primary,
                marginBottom: '15px',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
            }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#3498db' }}>
                    <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"/>
                    <path d="M12 6v6l4 2"/>
                </svg>
                Peanut
            </h3>

            <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                marginBottom: '20px'
            }}>
                <p style={{
                    fontSize: isMobile ? '14px' : '16px',
                    lineHeight: '1.6',
                    color: colors.text
                }}>
                    <span style={styles.bold}>Base Temperature (T<sub>base</sub>):</span> 56°F (13.3°C)
                </p>
                <p style={{
                    fontSize: isMobile ? '14px' : '16px',
                    lineHeight: '1.6',
                    color: colors.text
                }}>
                    <span style={styles.bold}>Temperature Cap (T<sub>cap</sub>):</span> 95°F (35°C) — <a href="https://content.ces.ncsu.edu/pdf/peanut-production-practices/2025-12-12/3._on_Practices.pdf" target="_blank" rel="noopener noreferrer" style={{fontSize: '12px', color: colors.link}}>NC State 2026 Peanut Information, Table 3-3</a>
                </p>
                <p style={{
                    fontSize: isMobile ? '14px' : '16px',
                    lineHeight: '1.6',
                    color: colors.text
                }}>
                    <span style={styles.bold}>GDD Start:</span> Emergence, taken as 7 days after the planting date (2025 Virginia Peanut Production Guide, Table 14)
                </p>
            </div>

            <p style={{fontSize: '13px', color: '#666', fontStyle: 'italic', marginTop: '15px', lineHeight: '1.5'}}>
                Harvest maturity (R8) is from the 2025 Virginia Peanut Production Guide, Table 5. R1-R7 are that guide's days-after-planting stages (Table 14) converted to GDD (base 56°F, cap 95°F, counted from emergence) using daily GRIDMET weather at Tidewater AREC, Suffolk, VA, for May 1 plantings in 2015-2024. GDD is a guide only; confirm stages in the field.
            </p>

            <h4 style={{
                fontSize: isMobile ? '16px' : '18px',
                color: colors.secondary,
                marginBottom: '15px',
                marginTop: '20px',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
            }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#3498db' }}>
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                </svg>
                Growth Stages and GDD Criteria
            </h4>

            {/* Visual Flow Diagram for Peanut */}
            <div style={{
                backgroundColor: 'white',
                borderRadius: '8px',
                padding: '15px',
                marginBottom: '25px',
                boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                overflowX: 'auto'
            }}>
                <div style={{
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    minWidth: isMobile ? '900px' : '100%',
                    gap: '5px'
                }}>
                    {[
                        { stage: 'Emergence', gdd: '0', color: '#E3F2FD' },
                        { stage: 'Flower (R1)', gdd: '580', color: '#BBDEFB' },
                        { stage: 'Peg (R2)', gdd: '790', color: '#90CAF9' },
                        { stage: 'Pod (R3)', gdd: '1,120', color: '#64B5F6' },
                        { stage: 'Full Pod (R4)', gdd: '1,240', color: '#42A5F5' },
                        { stage: 'Pod-Fill (R5)', gdd: '1,360', color: '#2196F3' },
                        { stage: 'Full Seed (R6)', gdd: '1,600', color: '#1976D2' },
                        { stage: 'Maturity (R7)', gdd: '2,450', color: '#1565C0' },
                        { stage: 'Harvest (R8)', gdd: '2,650', color: '#0D47A1' }
                    ].map((item, index) => (
                        <div key={index} style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            position: 'relative',
                            flex: '1'
                        }}>
                            <div style={{
                                width: '100%',
                                height: '30px',
                                backgroundColor: item.color,
                                borderRadius: '4px',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                fontWeight: '600',
                                fontSize: '12px',
                                color: index > 5 ? 'white' : '#333',
                                marginBottom: '8px'
                            }}>
                                {item.stage}
                            </div>
                            <div style={{
                                fontSize: '11px',
                                color: colors.text,
                                textAlign: 'center'
                            }}>
                                {item.gdd} GDD
                            </div>
                            {index < 8 && (
                                <div style={{
                                    position: 'absolute',
                                    right: '-12px',
                                    top: '15px',
                                    zIndex: '1',
                                    backgroundColor: '#3498db',
                                    width: '24px',
                                    height: '2px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'flex-end'
                                }}>
                                    <div style={{
                                        width: 0,
                                        height: 0,
                                        borderTop: '6px solid transparent',
                                        borderBottom: '6px solid transparent',
                                        borderLeft: '8px solid #3498db',
                                        marginRight: '-8px'
                                    }}></div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
                gap: '20px',
                marginLeft: '10px'
            }}>
                {[
                    { title: '1. Emergence (0 GDD, ~7 days after planting)', desc: 'Seedling cracks the ground; cotyledons visible. GDD counting starts here.', mgmt: 'Ensure adequate soil moisture, scout for early pests (thrips, cutworms), complete weed control program' },
                    { title: '2. Flower/R1 (580 GDD, ~45 days after planting)', desc: 'One-half of the plants with a bloom', mgmt: 'Monitor for foliar diseases, maintain soil moisture' },
                    { title: '3. Beginning Peg/R2 (790 GDD, ~55 days after planting)', desc: 'First visible peg (gynophore)', mgmt: 'Critical water needs period, avoid cultivation, monitor calcium levels' },
                    { title: '4. Beginning Pod/R3 (1,120 GDD, ~70 days after planting)', desc: 'Peg tip swollen to twice the peg diameter', mgmt: 'Maintain consistent soil moisture, apply calcium if needed' },
                    { title: '5. Full Pod/R4 (1,240 GDD, ~75 days after planting)', desc: 'Fully expanded pod, to dimensions characteristic of the variety', mgmt: 'Monitor for leaf spot and white mold, apply fungicides' },
                    { title: '6. Beginning Pod-Fill/R5 (1,360 GDD, ~80 days after planting)', desc: 'Pod in which seed is visible in cross-section', mgmt: 'Maintain irrigation, continue disease management' },
                    { title: '7. Full Size Seed/R6 (1,600 GDD, ~90 days after planting)', desc: 'Seed is filling the pod cavity', mgmt: 'Monitor soil moisture, continue fungicide program' },
                    { title: '8. Beginning Maturity/R7 (2,450 GDD, ~130 days after planting)', desc: 'Pods have interior hull color and orange-to-brown mesocarp', mgmt: 'Begin maturity assessment, prepare for harvest' },
                    { title: '9. Harvest Maturity/R8 (2,650 GDD, ~150-160 days after planting)', desc: '70% of harvestable pods have orange, brown, or black mesocarp. Varies by variety: Sullivan 2,600; Bailey II, NC-20, Emery 2,650; Walton, Wynne 2,700 GDD.', mgmt: 'Confirm digging date with the pod blast (hull color) method' }
                ].map((item, index) => (
                    <div key={index}>
                        <h5 style={{
                            fontSize: isMobile ? '15px' : '16px',
                            fontWeight: '600',
                            color: colors.primary,
                            marginBottom: '8px'
                        }}>
                            {item.title}
                        </h5>
                        <ul style={{...styles.list, marginLeft: '15px'}}>
                            <li style={styles.listItem}>{item.desc}</li>
                            <li style={styles.listItem}>Management: {item.mgmt}</li>
                        </ul>
                    </div>
                ))}
            </div>

            <h4 style={{
                fontSize: isMobile ? '16px' : '18px',
                color: colors.secondary,
                marginBottom: '15px',
                marginTop: '30px',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
            }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#3498db' }}>
                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
                </svg>
                References for Peanut Growth Stages
            </h4>

            <div style={{
                backgroundColor: 'white',
                borderRadius: '8px',
                padding: '15px',
                boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                marginTop: '15px'
            }}>
                <h5 style={{
                    fontSize: '15px',
                    fontWeight: '600',
                    color: colors.primary,
                    marginBottom: '10px'
                }}>
                    Resources
                </h5>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
                    gap: '15px',
                }}>
                    <div>
                        <ul style={{...styles.list}}>
                            <li style={{...styles.listItem}}>
                                <a 
                                    href="https://www.pubs.ext.vt.edu/category/crops.html" 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    style={{color: colors.link, textDecoration: 'none', fontWeight: '500'}}
                                >
                                    Virginia Cooperative Extension (2025). 2025 Virginia Peanut Production Guide, SPES-652
                                </a>
                                <span style={{fontSize: '13px', display: 'block', color: '#666', marginTop: '2px'}}>
                                    Table 5: heat units to maturity by variety (R8). Table 14: growth stages in days after planting (Tidewater AREC, May 1 planting)
                                </span>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <ul style={{...styles.list}}>
                            <li style={{...styles.listItem}}>
                                <a 
                                    href="https://content.ces.ncsu.edu/pdf/peanut-production-practices/2025-12-12/3._on_Practices.pdf" 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    style={{color: colors.link, textDecoration: 'none', fontWeight: '500'}}
                                >
                                    NC State Extension (2026). 2026 Peanut Information, Chapter 3: Peanut Production Practices
                                </a>
                                <span style={{fontSize: '13px', display: 'block', color: '#666', marginTop: '2px'}}>
                                    Table 3-3: heat units to maturity by variety (56°F base, 95°F ceiling)
                                </span>
                            </li>
                            <li style={{...styles.listItem}}>
                                <a 
                                    href="https://www.climatologylab.org/gridmet.html" 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    style={{color: colors.link, textDecoration: 'none', fontWeight: '500'}}
                                >
                                    GRIDMET daily weather data (Climatology Lab, University of California Merced)
                                </a>
                                <span style={{fontSize: '13px', display: 'block', color: '#666', marginTop: '2px'}}>
                                    Weather used to convert Table 14 days after planting to GDD
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default PeanutContent;
