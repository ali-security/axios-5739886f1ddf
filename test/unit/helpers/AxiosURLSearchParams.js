import assert from 'assert';
import AxiosURLSearchParams from '../../../lib/helpers/AxiosURLSearchParams.js';
import buildURL from '../../../lib/helpers/buildURL.js';

describe('helpers::AxiosURLSearchParams', function () {
  it('should keep null bytes percent-encoded', function () {
    const params = new AxiosURLSearchParams({a: 'foo\x00bar'});

    assert.strictEqual(params.toString(), 'a=foo%00bar');
  });

  it('should not emit raw null bytes in serialized params', function () {
    const serialized = new AxiosURLSearchParams({'k\x00': 'v\x00'}).toString();

    assert.strictEqual(serialized.indexOf('\x00'), -1);
    assert.strictEqual(serialized, 'k%00=v%00');
  });

  it('should keep null bytes percent-encoded in built URLs', function () {
    const url = buildURL('/foo', {a: 'x\x00y'});

    assert.strictEqual(url, '/foo?a=x%00y');
  });
});
