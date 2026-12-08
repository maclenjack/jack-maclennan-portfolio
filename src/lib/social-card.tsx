/* eslint-disable @next/next/no-img-element -- ImageResponse requires a native img element. */
import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';

interface SocialCardOptions {
  category: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageFit?: 'contain' | 'cover';
}

export async function createSocialCard({
  category,
  title,
  subtitle,
  imageSrc,
  imageFit = 'cover'
}: SocialCardOptions): Promise<ImageResponse> {
  const imagePath = join(process.cwd(), 'public', imageSrc.replace(/^\/+/, ''));
  const imageBytes = await readFile(imagePath);
  const imageType = extname(imagePath).toLowerCase() === '.png' ? 'image/png' : 'image/jpeg';
  const imageData = `data:${imageType};base64,${imageBytes.toString('base64')}`;

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        padding: 56,
        color: '#f8fafc',
        backgroundColor: '#071b18',
        fontFamily: 'Arial, sans-serif',
        position: 'relative'
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: 0,
          width: 12,
          backgroundColor: '#10b981'
        }}
      />
      <div
        style={{
          width: 630,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '22px 0'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 7,
              backgroundColor: '#34d399'
            }}
          />
          <div
            style={{
              marginLeft: 14,
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: 2,
              color: '#e2e8f0'
            }}
          >
            JACK MACLENNAN
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', marginTop: 30, marginBottom: 30 }}>
          <div
            style={{
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: 3,
              color: '#34d399',
              textTransform: 'uppercase'
            }}
          >
            {category}
          </div>
          <div
            style={{
              display: 'flex',
              marginTop: 18,
              fontSize: title.length > 27 ? 54 : 68,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: -1
            }}
          >
            {title}
          </div>
          <div
            style={{
              display: 'flex',
              marginTop: 24,
              fontSize: 25,
              lineHeight: 1.35,
              color: '#cbd5e1'
            }}
          >
            {subtitle}
          </div>
        </div>
        <div style={{ fontSize: 19, fontWeight: 600, color: '#6ee7b7' }}>jackmaclennan.dev</div>
      </div>
      <div
        style={{
          display: 'flex',
          width: 400,
          height: 500,
          marginLeft: 32,
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          borderRadius: 28,
          border: '2px solid #164e3b',
          backgroundColor: '#f8fafc'
        }}
      >
        <img
          src={imageData}
          alt=""
          style={{
            width: '100%',
            height: '100%',
            objectFit: imageFit
          }}
        />
      </div>
    </div>,
    {
      width: 1200,
      height: 630
    }
  );
}
