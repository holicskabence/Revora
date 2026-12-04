import { imageFileError, readAsDataUrl } from './image-file';

const TWO_MEGABYTES = 2 * 1024 * 1024;

describe('imageFileError', () => {
  it('imageFileError_SmallPng_ReturnsNull', () => {
    const error = imageFileError({ type: 'image/png', size: 120_000 });

    expect(error).toBeNull();
  });

  it('imageFileError_Gif_ReturnsType', () => {
    const error = imageFileError({ type: 'image/gif', size: 120_000 });

    expect(error).toBe('type');
  });

  it('imageFileError_JpegOverTwoMegabytes_ReturnsSize', () => {
    const error = imageFileError({ type: 'image/jpeg', size: TWO_MEGABYTES + 1 });

    expect(error).toBe('size');
  });
});

describe('readAsDataUrl', () => {
  it('readAsDataUrl_PngBlob_ReturnsDataUrl', async () => {
    const dataUrl = await readAsDataUrl(new Blob(['png'], { type: 'image/png' }));

    expect(dataUrl).toBe('data:image/png;base64,cG5n');
  });
});
