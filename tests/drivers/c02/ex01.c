#include "../driver.h"

char	*ft_strncpy(char *dest, char *src, unsigned int n);

/* each input is "text" n */
int	main(int argc, char **argv)
{
	INPUTS("hello", "3", "hi", "6", "", "4", "exact", "5");
	for (int i = 0; i + 1 < n_in; i += 2)
	{
		unsigned int	n = atoi(in[i + 1]);
		char			a[64], b[64];

		if (n > 60)
			n = 60;
		memset(a, '#', sizeof(a));
		memset(b, '#', sizeof(b));
		ft_strncpy(a, in[i], n);
		strncpy(b, in[i], n);
		show(in[i]);
		printf(", %u -> ", n);
		for (unsigned int k = 0; k < n + 1; k++)
			printf("%s", a[k] == '\0' ? "\\0" : (char[2]){a[k], 0});
		printf(" (%s)\n", verdict(!memcmp(a, b, n + 1)));
	}
	return (0);
}
