#include "../driver.h"

unsigned int	ft_strlcpy(char *dest, char *src, unsigned int size);

/* each input is "text" size */
int	main(int argc, char **argv)
{
	INPUTS("hello", "10", "hello", "3", "hello", "1", "hello", "0", "", "5");
	for (int i = 0; i + 1 < n_in; i += 2)
	{
		unsigned int	size = atoi(in[i + 1]);
		char			a[64], b[64];
		unsigned int	got;
		size_t			want;

		if (size > 60)
			size = 60;
		memset(a, '#', sizeof(a));
		memset(b, '#', sizeof(b));
		a[63] = b[63] = '\0';
		got = ft_strlcpy(a, in[i], size);
		want = ref_strlcpy(b, in[i], size);
		show(in[i]);
		printf(", %u -> returns %u, dest ", size, got);
		show(size ? a : "(untouched)");
		printf(" (%s)\n", verdict(got == want && !memcmp(a, b, sizeof(a))));
	}
	return (0);
}
