import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'Vantage Orbital Command';
export const size = {
    width: 1200,
    height: 630,
};

export const contentType = 'image/png';

export default async function Image() {
    const interSemiBold = fetch(
        new URL('https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuGKYAZ9hAqw.woff2', import.meta.url)
    ).then((res) => res.arrayBuffer());

    return new ImageResponse(
        (
            <div
                style={{
                    height: '100%',
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#09090b', // zinc-950
                    backgroundImage: 'radial-gradient(circle at 25px 25px, rgba(255, 255, 255, 0.2) 2%, transparent 0%), radial-gradient(circle at 75px 75px, rgba(255, 255, 255, 0.2) 2%, transparent 0%)',
                    backgroundSize: '100px 100px',
                    fontFamily: 'Inter',
                }}
            >
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '40px',
                    }}
                >
                    {/* Logo / Icon Simulation */}
                    <div
                        style={{
                            width: '80px',
                            height: '80px',
                            borderRadius: '50%',
                            border: '4px solid #f97316', // orange-500
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginRight: '32px',
                            boxShadow: '0 0 50px rgba(249, 115, 22, 0.5)',
                        }}
                    >
                        <div
                            style={{
                                width: '16px',
                                height: '16px',
                                backgroundColor: '#f97316',
                                borderRadius: '50%'
                            }}
                        />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <div
                            style={{
                                fontSize: 80,
                                fontWeight: 900,
                                color: 'white',
                                letterSpacing: '-0.05em',
                                lineHeight: 1,
                                textTransform: 'uppercase',
                            }}
                        >
                            VANTAGE
                        </div>
                        <div
                            style={{
                                fontSize: 24,
                                fontWeight: 500,
                                color: '#71717a', // zinc-500
                                letterSpacing: '0.4em',
                                textTransform: 'uppercase',
                                marginTop: '10px',
                            }}
                        >
                            Orbital Command
                        </div>
                    </div>
                </div>

                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        padding: '12px 24px',
                        backgroundColor: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '12px',
                    }}
                >
                    <div style={{ color: '#f97316', fontSize: 20, marginRight: '12px', fontWeight: 'bold' }}>//</div>
                    <div style={{ color: '#d4d4d8', fontSize: 20, fontFamily: 'monospace' }}>Global Planetary Coordinate System</div>
                </div>

            </div>
        ),
        {
            ...size,
            fonts: [
                {
                    name: 'Inter',
                    data: await interSemiBold,
                    style: 'normal',
                    weight: 400,
                },
            ],
        }
    );
}
